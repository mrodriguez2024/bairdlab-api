import { Controller, Get, UseGuards } from '@nestjs/common';
import { LabService } from './lab.service';

@Controller('lab')
export class LabController {
  constructor(private labService: LabService) {}

  @Get('state')
  async getLabState() {
    return this.labService.getLabState();
  }
}
