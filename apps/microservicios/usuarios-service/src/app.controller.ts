import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  @MessagePattern({ cmd: 'health' })
  checkHealth() {
    return { status: 'ok', service: 'usuarios-service' };
  }
}
