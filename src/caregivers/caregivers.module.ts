import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Caregiver } from './caregiver.entity';
import { ComplianceItem } from './compliance.entity';
import { CallLog } from './call.entity';
import { CaregiversService } from './caregivers.service';
import { CaregiversController } from './caregivers.controller';
@Module({
 imports:[TypeOrmModule.forFeature([Caregiver,ComplianceItem,CallLog])],
 controllers:[CaregiversController],
 providers:[CaregiversService]
})
export class CaregiversModule {}
