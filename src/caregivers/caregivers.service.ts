import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Caregiver } from './caregiver.entity';
import { ComplianceItem } from './compliance.entity';
import { CallLog } from './call.entity';
@Injectable()
export class CaregiversService{
 constructor(
  @InjectRepository(Caregiver) private cg:Repository<Caregiver>,
  @InjectRepository(ComplianceItem) private ci:Repository<ComplianceItem>,
  @InjectRepository(CallLog) private cl:Repository<CallLog>
 ){}
 async stats(){
  return{
   caregivers:await this.cg.count(),
   pending:await this.ci.count({where:{status:'Pending'}}),
   overdue:await this.ci.createQueryBuilder().where('due_date<CURDATE()').getCount()
  }
 }
 recent(){return this.cl.find({order:{call_time:'DESC'},take:10});}
 upcoming(){return this.ci.find({order:{due_date:'ASC'},take:10});}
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
}
