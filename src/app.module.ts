import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import ormconfig from './ormconfig';
import { CaregiversModule } from './caregivers/caregivers.module';
@Module({imports:[TypeOrmModule.forRoot(ormconfig),CaregiversModule]})
export class AppModule {}
