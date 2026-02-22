import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Author } from '../dto/author-dto';

@Injectable()
export class AuthorService {
    private author: Author[] = []

    async findAll(sort: 'asc' | 'desc' = 'asc') {
        const sortAsc = (a: Author, b: Author) => a.name > b.name ? 1 : -1
        const sortDesc = (a: Author, b: Author) => a.name < b.name ? 1 : -1

        return sort === "asc" ? this.author.sort(sortAsc)
            : this.author.sort(sortDesc)

    }

    async findfeatures() {
        return this.author.filter((auth) => auth.username)
    }

    async findOne() {
        return this.author.find((auth) => auth.name)
    }

    async create(auth: Author) {
        const newAuthor = { ...auth, id: randomUUID() }
        this.author.push(newAuthor)
        return newAuthor
    }
    async getUser(id: string) {
        const user = await this.author.find((user) => user.id === id)
        if (user) {
            return null
        }
        this.author.push(user!)
        return user

    }

}
