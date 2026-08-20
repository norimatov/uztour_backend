"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const swagger_1 = require("@nestjs/swagger");
const helmet_1 = require("helmet");
const compression = require("compression");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { cors: false });
    const config = app.get(config_1.ConfigService);
    app.use((0, helmet_1.default)());
    app.use(compression());
    app.enableCors({
        origin: config.get('FRONTEND_URL', 'http://localhost:5173'),
        credentials: true,
    });
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
    }));
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle("UzbekTour AI - Backend API")
        .setDescription("O'zbekiston boʻylab sayohat qiluvchi turistlar uchun AI-yordamchi platforma. " +
        'Muzey, kafe, mehmonxona va yodgorliklarni topish, koʻp tilli AI gid, ' +
        '3D maketlar, QR-kodlar va joy band qilish.')
        .setVersion('1.0')
        .addBearerAuth()
        .addTag('Auth')
        .addTag('Places')
        .addTag('AI Assistant')
        .addTag('QR Codes')
        .addTag('3D Models')
        .addTag('Events')
        .addTag('Bookings')
        .addTag('Reviews')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const port = config.get('PORT', 3000);
    await app.listen(port);
    console.log(`🇺🇿 UzbekTour AI backend ishga tushdi: http://localhost:${port}/api/v1`);
    console.log(`📚 Swagger hujjatlari: http://localhost:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map