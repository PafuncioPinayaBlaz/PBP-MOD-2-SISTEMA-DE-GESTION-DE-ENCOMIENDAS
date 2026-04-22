import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Encomienda } from './encomienda.entity';
import { DetalleEncomienda } from './detalle-encomienda.entity';
import { TipoPaquete } from './tipo-paquete.entity';
import { Seguro } from './seguro.entity';
import { EncomiendaService } from './encomienda.service';
import { EncomiendaController } from './encomienda.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Encomienda, DetalleEncomienda, TipoPaquete, Seguro])],
  providers: [EncomiendaService],
  controllers: [EncomiendaController],
  exports: [EncomiendaService],
})
export class EncomiendaModule {}
