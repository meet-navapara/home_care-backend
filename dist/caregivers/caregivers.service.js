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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaregiversService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const caregiver_entity_1 = require("./caregiver.entity");
const compliance_entity_1 = require("./compliance.entity");
const call_entity_1 = require("./call.entity");
let CaregiversService = class CaregiversService {
    cg;
    ci;
    cl;
    constructor(cg, ci, cl) {
        this.cg = cg;
        this.ci = ci;
        this.cl = cl;
    }
    async stats() {
        return {
            caregivers: await this.cg.count(),
            pending: await this.ci.count({ where: { status: 'Pending' } }),
            overdue: await this.ci.createQueryBuilder().where('due_date<CURDATE()').getCount()
        };
    }
    recent() { return this.cl.find({ order: { call_time: 'DESC' }, take: 10 }); }
    upcoming() { return this.ci.find({ order: { due_date: 'ASC' }, take: 10 }); }
    getStaticUpcomingDeadlines() {
        return [
            {
                caregiverName: 'James Anderson',
                code: '92345',
                complianceItem: 'Background Check',
                dueDate: '2024-10-20',
                status: 'Pending'
            },
            {
                caregiverName: 'Kevin Smith',
                code: '78936',
                complianceItem: 'Annual Health Assessment',
                dueDate: '2024-10-22',
                status: 'Overdue'
            }
        ];
    }
    getStaticRecentActivity() {
        return [
            {
                caregiverName: 'Kevin Smith1',
                code: '78936',
                activity: 'Annual Health Assessment Call',
                dateTime: '2024-10-15 10:30'
            },
            {
                caregiverName: 'Emily Johnson',
                code: '69645',
                activity: 'CPR Certification Reminder',
                dateTime: '2024-10-14 14:10'
            }
        ];
    }
};
exports.CaregiversService = CaregiversService;
exports.CaregiversService = CaregiversService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(caregiver_entity_1.Caregiver)),
    __param(1, (0, typeorm_1.InjectRepository)(compliance_entity_1.ComplianceItem)),
    __param(2, (0, typeorm_1.InjectRepository)(call_entity_1.CallLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], CaregiversService);
//# sourceMappingURL=caregivers.service.js.map