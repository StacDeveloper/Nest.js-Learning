import { Injectable } from '@nestjs/common';
import { blog } from 'src/dto/author-dto';

@Injectable()
export class BlogService {
    private blog: blog[] = []

    async findBlog(id: string) {
        const blog = await this.blog.find((blogid) => blogid.id === id)
        if(!blog){
            return "blog not found"
        }
        return blog
    }


}
