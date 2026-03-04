import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //全局验证管道

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,// 自动移除DTO中未声明字段
    transform: true,// 自动类型替换
  }))

  //配置swagger
  const config = new DocumentBuilder()
  .setTitle('AI')
  .setDescription('API')
  .setVersion('1.0.0')
  .addBearerAuth()
  .build()

  const document = SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api', app, document)

  //启动跨域
  app.enableCors()
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
