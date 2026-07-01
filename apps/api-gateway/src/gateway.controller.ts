import { Controller, Get, Post, Body, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { timeout, catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Controller('v1')
export class GatewayController {
  constructor(
    @Inject('USUARIOS_SERVICE') private usuariosClient: ClientProxy,
    @Inject('MATCHS_SERVICE') private matchsClient: ClientProxy,
    @Inject('CHATS_SERVICE') private chatsClient: ClientProxy,
  ) {}

  @Get('usuarios')
  getUsuarios() {
    return this.usuariosClient.send({ cmd: 'get_usuarios' }, {}).pipe(
      timeout(5000),
      catchError(err => throwError(() => new Error('Error de timeout en usuarios-service')))
    );
  }

  @Post('usuarios/registro')
  registro(@Body() body: any) {
    return this.usuariosClient.send({ cmd: 'registro' }, body);
  }
}
