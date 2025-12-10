"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaregiversModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const caregiver_entity_1 = require("./caregiver.entity");
const compliance_entity_1 = require("./compliance.entity");
const call_entity_1 = require("./call.entity");
const caregivers_service_1 = require("./caregivers.service");
const caregivers_controller_1 = require("./caregivers.controller");
let CaregiversModule = class CaregiversModule {
};
exports.CaregiversModule = CaregiversModule;
exports.CaregiversModule = CaregiversModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([caregiver_entity_1.Caregiver, compliance_entity_1.ComplianceItem, call_entity_1.CallLog])],
        controllers: [caregivers_controller_1.CaregiversController],
        providers: [caregivers_service_1.CaregiversService]
    })
], CaregiversModule);
//# sourceMappingURL=caregivers.module.js.map