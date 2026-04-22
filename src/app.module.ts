import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';
import { ClientesModule } from './modules/clientes/clientes.module';
import { SucursalesModule } from './modules/sucursales/sucursales.module';
import { EncomiendaModule } from './modules/encomiendas/encomienda.module';
import { EnviosModule } from './modules/envios/envios.module';
import { SeguimientoModule } from './modules/seguimiento/seguimiento.module';
import { PagosModule } from './modules/pagos/pagos.module';
import { FacturasModule } from './modules/facturas/facturas.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { EmpleadosModule } from './modules/empleados/empleados.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({ useFactory: databaseConfig }),
    ClientesModule,
    SucursalesModule,
    EncomiendaModule,
    EnviosModule,
    SeguimientoModule,
    PagosModule,
    FacturasModule,
    UsuariosModule,
    EmpleadosModule,
  ],
})
export class AppModule {}
