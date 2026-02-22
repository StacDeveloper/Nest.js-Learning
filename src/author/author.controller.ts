import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { AuthorService } from './author.service';
import { Author } from '../dto/author-dto';
import { ApiKeyGuard } from 'src/guards/api-key.guard';


@UseGuards(ApiKeyGuard)
@Controller('author')
export class AuthorController {
    constructor(private authorService: AuthorService) { }
    @Get()
    findAll(@Query('sort') sort: 'asc' | 'desc' = 'desc') {
        return this.authorService.findAll(sort)
    }

    @Get('features')
    findfeature() {
        return this.authorService.findfeatures()
    }

    @Post('create')
    create(@Body() auth: Author) {
        return this.authorService.create(auth)
    }
    @Get(':id')
    findUser(@Param() id: string) {
        return this.authorService.getUser(id)
    }
}