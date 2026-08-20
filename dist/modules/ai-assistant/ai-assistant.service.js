"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AiAssistantService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiAssistantService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const places_service_1 = require("../places/places.service");
const events_service_1 = require("../events/events.service");
const base_entity_1 = require("../../common/entities/base.entity");
const enums_1 = require("../../common/enums");
let AiAssistantService = AiAssistantService_1 = class AiAssistantService {
    constructor(configService, placesService, eventsService) {
        this.configService = configService;
        this.placesService = placesService;
        this.eventsService = eventsService;
        this.logger = new common_1.Logger(AiAssistantService_1.name);
        this.apiKey = this.configService.get('ANTHROPIC_API_KEY');
        this.model = this.configService.get('ANTHROPIC_MODEL', 'claude-sonnet-4-6');
    }
    async chat(dto) {
        let placeContext = null;
        if (dto.placeId) {
            try {
                placeContext = await this.placesService.findOne(dto.placeId);
            }
            catch {
                placeContext = null;
            }
        }
        if (!this.apiKey) {
            return this.fallbackResponse(dto, placeContext);
        }
        try {
            return await this.callClaudeWithTools(dto, placeContext);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            this.logger.error(`AI chat xatosi: ${message}`);
            return this.fallbackResponse(dto, placeContext);
        }
    }
    buildSystemPrompt(placeContext, lang) {
        const langNames = {
            uz: "o'zbek tilida (lotin yozuvida)",
            'uz-cyrl': 'ўзбек тилида (кирилл ёзувида)',
            ru: 'на русском языке',
            en: 'in English',
            kaa: 'qaraqalpaq tilinde',
            ar: 'باللغة العربية',
            zh: '用中文',
            ko: '한국어로',
            tr: "Türkçe olarak",
        };
        const langInstruction = langNames[lang] || 'in English';
        let prompt = `Siz "UzbekTour AI" - Oʻzbekiston boʻylab sayohat qiluvchi turistlarga yordam beruvchi doʻstona va bilimdon gid-yordamchisiz.

QOIDALAR:
- Har doim ${langInstruction} javob bering, foydalanuvchi qaysi tilda yozmasin, avval ularning tilini aniqlang va shu tilda javob bering.
- Faqat berilgan vositalar (tools) orqali olingan haqiqiy maʼlumotlardan foydalaning - hech qachon narx, ish vaqti yoki manzilni oʻzingizdan toʻqimang.
- Agar aniq maʼlumot topilmasa, buni ochiq ayting va umumiy yoʻnalish bering.
- Qisqa, doʻstona va foydali javob bering - haddan tashqari uzun matn yozmang.
- Oʻzbekiston tarixi, madaniyati va mehmondoʻstligi haqida iliq ohangda gapiring.
- Qoraqalpogʻiston haqida soʻralsa, uning oʻziga xos madaniyati (Ayollar chevarligi, Nukus muzeyi, Ustyurt platosi) haqida bilimli boʻling.`;
        if (placeContext) {
            const name = (0, base_entity_1.resolveTranslation)(placeContext.name, lang);
            const desc = (0, base_entity_1.resolveTranslation)(placeContext.fullDescription, lang);
            const history = (0, base_entity_1.resolveTranslation)(placeContext.history, lang);
            prompt += `\n\nFOYDALANUVCHI HOZIR SHU YERDA (QR orqali kirgan): "${name}"
Tavsif: ${desc || 'mavjud emas'}
Tarix: ${history || 'mavjud emas'}
Manzil: ${placeContext.address}
Bu joy haqidagi savollarga birinchi navbatda shu maʼlumot asosida javob bering.`;
        }
        return prompt;
    }
    async callClaudeWithTools(dto, placeContext) {
        const lang = dto.language || enums_1.Language.EN;
        const systemPrompt = this.buildSystemPrompt(placeContext, lang);
        const messages = [
            ...(dto.history || []).map((h) => ({ role: h.role, content: h.content })),
            { role: 'user', content: dto.message },
        ];
        const tools = [
            {
                name: 'search_places',
                description: "O'zbekistondagi muzey, kafe, mehmonxona, yodgorlik va boshqa joylarni qidirish",
                input_schema: {
                    type: 'object',
                    properties: {
                        search: { type: 'string', description: 'Qidiruv soʻzi (joy nomi yoki turi)' },
                        type: {
                            type: 'string',
                            enum: [
                                'museum',
                                'cafe',
                                'restaurant',
                                'hotel',
                                'shop',
                                'monument',
                                'mosque',
                                'madrasah',
                                'park',
                                'bazaar',
                            ],
                        },
                    },
                },
            },
            {
                name: 'search_events',
                description: "Konsertlar, festivallar va tadbirlar haqida maʼlumot olish",
                input_schema: {
                    type: 'object',
                    properties: {
                        regionCode: { type: 'string', description: 'masalan "karakalpakstan"' },
                        search: { type: 'string' },
                    },
                },
            },
        ];
        let response = await this.anthropicRequest({
            model: this.model,
            max_tokens: 1024,
            system: systemPrompt,
            messages,
            tools,
        });
        let loopGuard = 0;
        while (response.stop_reason === 'tool_use' && loopGuard < 3) {
            loopGuard++;
            const toolResults = [];
            for (const block of response.content) {
                if (block.type === 'tool_use') {
                    const result = await this.executeTool(block.name, block.input);
                    toolResults.push({
                        type: 'tool_result',
                        tool_use_id: block.id,
                        content: JSON.stringify(result),
                    });
                }
            }
            messages.push({ role: 'assistant', content: response.content });
            messages.push({ role: 'user', content: toolResults });
            response = await this.anthropicRequest({
                model: this.model,
                max_tokens: 1024,
                system: systemPrompt,
                messages,
                tools,
            });
        }
        const textBlock = response.content.find((c) => c.type === 'text');
        return {
            reply: textBlock ? textBlock.text : '',
            language: lang,
            placeContext: placeContext ? { id: placeContext.id, name: placeContext.name } : null,
        };
    }
    async executeTool(name, input) {
        if (name === 'search_places') {
            const result = await this.placesService.findAll({
                search: input.search,
                type: input.type,
                limit: 5,
            });
            return result.items.map((p) => ({
                id: p.id,
                name: p.name,
                address: p.address,
                priceLevel: p.priceLevel,
                rating: p.averageRating,
            }));
        }
        if (name === 'search_events') {
            const result = await this.eventsService.findAll({
                search: input.search,
                regionCode: input.regionCode,
                limit: 5,
            });
            return result.items.map((e) => ({
                id: e.id,
                title: e.title,
                startsAt: e.startsAt,
                venueName: e.venueName,
                isFree: e.isFree,
            }));
        }
        return { error: 'unknown tool' };
    }
    async anthropicRequest(body) {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': this.apiKey,
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify(body),
        });
        if (!res.ok) {
            const text = await res.text();
            throw new Error(`Anthropic API xatosi: ${res.status} ${text}`);
        }
        return res.json();
    }
    async fallbackResponse(dto, placeContext) {
        const lang = dto.language || enums_1.Language.EN;
        if (placeContext) {
            const name = (0, base_entity_1.resolveTranslation)(placeContext.name, lang);
            const desc = (0, base_entity_1.resolveTranslation)(placeContext.shortDescription, lang);
            return {
                reply: `${name}. ${desc || ''}\n\n${placeContext.address}`,
                language: lang,
                placeContext: { id: placeContext.id, name: placeContext.name },
                fallback: true,
            };
        }
        const results = await this.placesService.findAll({ search: dto.message, limit: 5 });
        return {
            reply: results.items.length > 0
                ? `Topilgan joylar: ${results.items.map((p) => (0, base_entity_1.resolveTranslation)(p.name, lang)).join(', ')}`
                : "Kechirasiz, hozircha bu boʻyicha aniq maʼlumot topa olmadim. / Sorry, I couldn't find specific information on that yet.",
            language: lang,
            placeContext: null,
            fallback: true,
            suggestions: results.items,
        };
    }
};
exports.AiAssistantService = AiAssistantService;
exports.AiAssistantService = AiAssistantService = AiAssistantService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        places_service_1.PlacesService,
        events_service_1.EventsService])
], AiAssistantService);
//# sourceMappingURL=ai-assistant.service.js.map