import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Validación global
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('Sistema de Encomiendas - Grupo 5')
    .setDescription('API REST para gestión integral de encomiendas y transporte')
    .setVersion('1.0')
    .addTag('Clientes')
    .addTag('Sucursales')
    .addTag('Encomiendas')
    .addTag('Envios')
    .addTag('Seguimiento')
    .addTag('Pagos')
    .addTag('Facturas')
    .addTag('Usuarios')
    .addTag('Empleados')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
  console.log(`📚 Swagger disponible en http://localhost:${port}/api/docs`);
}
bootstrap();
