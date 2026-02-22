import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ConfigModule } from './config/config.module';
import { AuthorModule } from './author/author.module';
import { BlogService } from './blog/blog.service';

@Module({
  imports: [UsersModule, ConfigModule, AuthorModule],
  controllers: [AppController],
  providers: [AppService, BlogService],
})
export class AppModule {}
