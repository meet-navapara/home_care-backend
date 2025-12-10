import { Controller, Get } from '@nestjs/common';
import { CaregiversService } from './caregivers.service';
@Controller('caregivers')
export class CaregiversController {
    constructor(private s: CaregiversService) { }
    @Get('stats') stats() { return this.s.stats(); }
    @Get('nstats') nstats() { return this.s.stats(); }
    @Get('recent-activity') recent() { return this.s.recent(); }
    @Get('upcoming-deadlines') deadlines() { return this.s.upcoming(); }
    @Get('new-deadlines') new_deadlines() { return this.s.getStaticUpcomingDeadlines(); }
    @Get('new2') new2() { return this.s.getStaticRecentActivity(); }
}
