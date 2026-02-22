import { Controller, Get, Param } from "@nestjs/common";
import { BlogService } from "./blog.service";

@Controller('blog')
export class BlogController {
    constructor(private blogService: BlogService) { }

    @Get()
    findBlog(@Param() id: string) {
        return this.blogService.findBlog(id)
    }
}


