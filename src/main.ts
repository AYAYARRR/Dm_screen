import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

async function start() {
  const PORT = process.env.PORT || 5000;
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle("Dm_screen")
    .setDescription("Доки")
    .setVersion("1.0.0")
    .addTag("Yarkaila")
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("/api/docs", app, documentFactory);

  await app.listen(PORT, () =>
    console.log(`server on ${PORT} port, sure u know it.`)
  );
}

start();
