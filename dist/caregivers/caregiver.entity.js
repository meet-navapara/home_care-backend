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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Caregiver = void 0;
const typeorm_1 = require("typeorm");
const compliance_entity_1 = require("./compliance.entity");
const call_entity_1 = require("./call.entity");
let Caregiver = class Caregiver {
    id;
    name;
    code;
    compliance;
    calls;
};
exports.Caregiver = Caregiver;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Caregiver.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Caregiver.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Caregiver.prototype, "code", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => compliance_entity_1.ComplianceItem, c => c.caregiver),
    __metadata("design:type", Array)
], Caregiver.prototype, "compliance", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => call_entity_1.CallLog, c => c.caregiver),
    __metadata("design:type", Array)
], Caregiver.prototype, "calls", void 0);
exports.Caregiver = Caregiver = __decorate([
    (0, typeorm_1.Entity)()
], Caregiver);
//# sourceMappingURL=caregiver.entity.js.map