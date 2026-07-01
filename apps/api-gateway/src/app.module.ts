import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { GatewayController } from './gateway.controller';

@Module({
  imports: [
    ClientsModule.register([
      { name: 'USUARIOS_SERVICE', transport: Transport.TCP, options: { host: 'localhost', port: 3001 } },
      { name: 'MATCHS_SERVICE', transport: Transport.TCP, options: { host: 'localhost', port: 3002 } },
      { name: 'CHATS_SERVICE', transport: Transport.TCP, options: { host: 'localhost', port: 3003 } },
    ]),
  ],
  controllers: [GatewayController],
})
export class AppModule {}
