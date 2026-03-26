import { Controller, Get } from '@nestjs/common';
import { GetLabStateUseCase } from '../../application/use-cases/lab/get-lab-state.use-case';

@Controller('lab')
export class LabController {
  constructor(private getLabStateUseCase: GetLabStateUseCase) {}

  @Get('state')
  async getLabState() {
    return this.getLabStateUseCase.execute();
  }
}
