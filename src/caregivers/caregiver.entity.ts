import { Entity,PrimaryGeneratedColumn,Column,OneToMany } from 'typeorm';
import { ComplianceItem } from './compliance.entity';
import { CallLog } from './call.entity';
@Entity() export class Caregiver{
 @PrimaryGeneratedColumn() id:number;
 @Column() name:string;
 @Column() code:string;
 @OneToMany(()=>ComplianceItem,c=>c.caregiver) compliance:ComplianceItem[];
 @OneToMany(()=>CallLog,c=>c.caregiver) calls:CallLog[];
}
