import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SendMessageDto } from './dto/chat.dto';
import { PlacesService } from '@app/modules/places/places.service';
import { EventsService } from '@app/modules/events/events.service';
import { resolveTranslation } from '@app/common/entities/base.entity';
import { Language } from '@app/common/enums';

/**
 * AI Yordamchi - platformaning yuragi.
 *
 * Ish tamoyili:
 *  1. Foydalanuvchi savol yozadi (istalgan tilda) - QR orqali kelgan boʻlsa
 *     placeId beriladi va suhbat shu joy kontekstida boshlanadi.
 *  2. Anthropic Claude API'ga tool-use (function calling) bilan murojaat qilinadi:
 *     model kerak boʻlsa "search_places" yoki "search_events" toolini chaqiradi,
 *     bizning haqiqiy bazamizdan maʼlumot oladi (hech qachon oʻzidan toʻqimaydi),
 *     va shu asosda foydalanuvchi tilida tabiiy javob yozadi.
 *  3. Bu yerda Claude Sonnet 4.6 ishlatiladi - koʻp tilli, tez va ishonchli.
 *
 * Muhim: ANTHROPIC_API_KEY .env faylida boʻlishi kerak. Agar boʻlmasa,
 * fallback rejimda oddiy qidiruv natijalari qaytariladi (tizim baribir ishlaydi).
 */
@Injectable()
export class AiAssistantService {
  private readonly logger = new Logger(AiAssistantService.name);
  private readonly apiKey: string;
  private readonly model: string;

  constructor(
    private configService: ConfigService,
    private placesService: PlacesService,
    private eventsService: EventsService,
  ) {
    this.apiKey = this.configService.get<string>('ANTHROPIC_API_KEY');
    this.model = this.configService.get<string>('ANTHROPIC_MODEL', 'claude-sonnet-4-6');
  }

  async chat(dto: SendMessageDto) {
    let placeContext = null;
    if (dto.placeId) {
      try {
        placeContext = await this.placesService.findOne(dto.placeId);
      } catch {
        placeContext = null;
      }
    }

    if (!this.apiKey) {
      return this.fallbackResponse(dto, placeContext);
    }

    try {
      return await this.callClaudeWithTools(dto, placeContext);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`AI chat xatosi: ${message}`);
      return this.fallbackResponse(dto, placeContext);
    }
  }

  private buildSystemPrompt(placeContext: any, lang: Language): string {
    const langNames: Record<string, string> = {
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
      const name = resolveTranslation(placeContext.name, lang);
      const desc = resolveTranslation(placeContext.fullDescription, lang);
      const history = resolveTranslation(placeContext.history, lang);
      prompt += `\n\nFOYDALANUVCHI HOZIR SHU YERDA (QR orqali kirgan): "${name}"
Tavsif: ${desc || 'mavjud emas'}
Tarix: ${history || 'mavjud emas'}
Manzil: ${placeContext.address}
Bu joy haqidagi savollarga birinchi navbatda shu maʼlumot asosida javob bering.`;
    }

    return prompt;
  }

  /**
   * Anthropic Messages API'ga tool-use bilan murojaat.
   * search_places va search_events toollari modelga bizning bazamizni
   * "chaqirish" imkonini beradi.
   */
  private async callClaudeWithTools(dto: SendMessageDto, placeContext: any) {
    const lang = dto.language || Language.EN;
    const systemPrompt = this.buildSystemPrompt(placeContext, lang);

    const messages = [
      ...(dto.history || []).map((h) => ({ role: h.role, content: h.content })),
      { role: 'user', content: dto.message },
    ];

    const tools = [
      {
        name: 'search_places',
        description:
          "O'zbekistondagi muzey, kafe, mehmonxona, yodgorlik va boshqa joylarni qidirish",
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

    // Agar model tool chaqirsa - bajaramiz va natijani qaytarib yuboramiz
    let loopGuard = 0;
    while (response.stop_reason === 'tool_use' && loopGuard < 3) {
      loopGuard++;
      const toolResults: { type: string; tool_use_id: string; content: string }[] = [];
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
      messages.push({ role: 'assistant', content: response.content as any });
      messages.push({ role: 'user', content: toolResults as any });

      response = await this.anthropicRequest({
        model: this.model,
        max_tokens: 1024,
        system: systemPrompt,
        messages,
        tools,
      });
    }

    const textBlock = response.content.find((c: any) => c.type === 'text');
    return {
      reply: textBlock ? textBlock.text : '',
      language: lang,
      placeContext: placeContext ? { id: placeContext.id, name: placeContext.name } : null,
    };
  }

  private async executeTool(name: string, input: any) {
    if (name === 'search_places') {
      const result = await this.placesService.findAll({
        search: input.search,
        type: input.type,
        limit: 5,
      } as any);
      return result.items.map((p: any) => ({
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
      } as any);
      return result.items.map((e: any) => ({
        id: e.id,
        title: e.title,
        startsAt: e.startsAt,
        venueName: e.venueName,
        isFree: e.isFree,
      }));
    }
    return { error: 'unknown tool' };
  }

  private async anthropicRequest(body: any) {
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

  /**
   * API kaliti sozlanmagan yoki xato yuz berganda ishlaydigan zaxira rejim -
   * oddiy qidiruv natijalarini qaytaradi, tizim toʻxtab qolmaydi.
   */
  private async fallbackResponse(dto: SendMessageDto, placeContext: any) {
    const lang = dto.language || Language.EN;
    if (placeContext) {
      const name = resolveTranslation(placeContext.name, lang);
      const desc = resolveTranslation(placeContext.shortDescription, lang);
      return {
        reply: `${name}. ${desc || ''}\n\n${placeContext.address}`,
        language: lang,
        placeContext: { id: placeContext.id, name: placeContext.name },
        fallback: true,
      };
    }
    const results = await this.placesService.findAll({ search: dto.message, limit: 5 } as any);
    return {
      reply:
        results.items.length > 0
          ? `Topilgan joylar: ${results.items.map((p: any) => resolveTranslation(p.name, lang)).join(', ')}`
          : "Kechirasiz, hozircha bu boʻyicha aniq maʼlumot topa olmadim. / Sorry, I couldn't find specific information on that yet.",
      language: lang,
      placeContext: null,
      fallback: true,
      suggestions: results.items,
    };
  }
}
