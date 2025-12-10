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
exports.CallLog = void 0;
const typeorm_1 = require("typeorm");
const caregiver_entity_1 = require("./caregiver.entity");
let CallLog = class CallLog {
    id;
    caregiver_id;
    call_time;
    notes;
    caregiver;
};
exports.CallLog = CallLog;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], CallLog.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], CallLog.prototype, "caregiver_id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CallLog.prototype, "call_time", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CallLog.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => caregiver_entity_1.Caregiver, c => c.calls),
    (0, typeorm_1.JoinColumn)({ name: 'caregiver_id' }),
    __metadata("design:type", caregiver_entity_1.Caregiver)
], CallLog.prototype, "caregiver", void 0);
exports.CallLog = CallLog = __decorate([
    (0, typeorm_1.Entity)()
], CallLog);
//# sourceMappingURL=call.entity.js.map