"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = {
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: 3306,
    username: process.env.DB_USERNAME || 'nest',
    password: process.env.DB_PASSWORD || 'nestpass',
    database: process.env.DB_DATABASE || 'nestdb',
    entities: ['dist/**/*.entity.js'],
    synchronize: true
};
//# sourceMappingURL=ormconfig.js.map