import { Entity,PrimaryGeneratedColumn,Column,ManyToOne,JoinColumn } from 'typeorm';
import { Caregiver } from './caregiver.entity';
@Entity() export class ComplianceItem{
 @PrimaryGeneratedColumn() id:number;
 @Column() caregiver_id:number;
 @Column() item_name:string;
 @Column() due_date:string;
 @Column() status:string;
 @ManyToOne(()=>Caregiver,c=>c.compliance)
 @JoinColumn({name:'caregiver_id'}) caregiver:Caregiver;
}
