import {  Module } from '@nestjs/common';
import { ConfigModule } from '../config/config.module';
import { AuthorController } from './author.controller';
import { AuthorService } from './author.service';

@Module({
    imports: [ConfigModule],
    controllers: [AuthorController],
    providers: [AuthorService],
    exports:[AuthorModule]
})
export class AuthorModule { }
