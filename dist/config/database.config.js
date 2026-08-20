"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('database', () => ({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'uzbektour',
    password: process.env.DB_PASSWORD || 'change_me',
    database: process.env.DB_DATABASE || 'uzbektour_db',
    autoLoadEntities: true,
    synchronize: process.env.NODE_ENV !== 'production',
    logging: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    ssl: process.env.DB_SSL === 'true'
        ? { rejectUnauthorized: false }
        : false,
}));
//# sourceMappingURL=database.config.js.map