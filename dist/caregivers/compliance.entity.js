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
exports.ComplianceItem = void 0;
const typeorm_1 = require("typeorm");
const caregiver_entity_1 = require("./caregiver.entity");
let ComplianceItem = class ComplianceItem {
    id;
    caregiver_id;
    item_name;
    due_date;
    status;
    caregiver;
};
exports.ComplianceItem = ComplianceItem;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], ComplianceItem.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], ComplianceItem.prototype, "caregiver_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ComplianceItem.prototype, "item_name", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ComplianceItem.prototype, "due_date", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], ComplianceItem.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => caregiver_entity_1.Caregiver, c => c.compliance),
    (0, typeorm_1.JoinColumn)({ name: 'caregiver_id' }),
    __metadata("design:type", caregiver_entity_1.Caregiver)
], ComplianceItem.prototype, "caregiver", void 0);
exports.ComplianceItem = ComplianceItem = __decorate([
    (0, typeorm_1.Entity)()
], ComplianceItem);
//# sourceMappingURL=compliance.entity.js.map