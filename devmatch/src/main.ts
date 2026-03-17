import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AuthGuard } from './auth/auth.guard';
import { RolesGuard } from './auth/roles.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: "http://localhost:5173",
  });

  app.useGlobalGuards(
    app.get(AuthGuard),
    app.get(RolesGuard)
  )
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
