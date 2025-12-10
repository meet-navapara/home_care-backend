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
exports.CaregiversController = void 0;
const common_1 = require("@nestjs/common");
const caregivers_service_1 = require("./caregivers.service");
let CaregiversController = class CaregiversController {
    s;
    constructor(s) {
        this.s = s;
    }
    stats() { return this.s.stats(); }
    nstats() { return this.s.stats(); }
    recent() { return this.s.recent(); }
    deadlines() { return this.s.upcoming(); }
    new_deadlines() { return this.s.getStaticUpcomingDeadlines(); }
    new2() { return this.s.getStaticRecentActivity(); }
};
exports.CaregiversController = CaregiversController;
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "stats", null);
__decorate([
    (0, common_1.Get)('nstats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "nstats", null);
__decorate([
    (0, common_1.Get)('recent-activity'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "recent", null);
__decorate([
    (0, common_1.Get)('upcoming-deadlines'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "deadlines", null);
__decorate([
    (0, common_1.Get)('new-deadlines'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "new_deadlines", null);
__decorate([
    (0, common_1.Get)('new2'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "new2", null);
exports.CaregiversController = CaregiversController = __decorate([
    (0, common_1.Controller)('caregivers'),
    __metadata("design:paramtypes", [caregivers_service_1.CaregiversService])
], CaregiversController);
//# sourceMappingURL=caregivers.controller.js.map