import { Entity,PrimaryGeneratedColumn,Column,ManyToOne,JoinColumn } from 'typeorm';
import { Caregiver } from './caregiver.entity';
@Entity() export class CallLog{
 @PrimaryGeneratedColumn() id:number;
 @Column() caregiver_id:number;
 @Column() call_time:string;
 @Column() notes:string;
 @ManyToOne(()=>Caregiver,c=>c.calls)
 @JoinColumn({name:'caregiver_id'}) caregiver:Caregiver;
}
