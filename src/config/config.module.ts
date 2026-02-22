import { Module } from '@nestjs/common';
import { ConfigService } from './config.service';
import { AuthorModule } from 'src/author/author.module';


@Module({
  providers: [ConfigService],
  imports: [AuthorModule],
  exports:[ConfigModule]
})
export class ConfigModule {}
