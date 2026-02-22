import { Injectable } from '@nestjs/common';
import { AuthorService } from '../author/author.service';

@Injectable()
export class ConfigService {
    constructor (private author:AuthorService){}
}
