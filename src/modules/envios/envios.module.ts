import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Envio } from './envio.entity';
import { EstadoEnvio } from './estado-envio.entity';
import { Entrega } from './entrega.entity';
import { EnviosService } from './envios.service';
import { EnviosController } from './envios.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Envio, EstadoEnvio, Entrega])],
  providers: [EnviosService],
  controllers: [EnviosController],
  exports: [EnviosService],
})
export class EnviosModule {}
