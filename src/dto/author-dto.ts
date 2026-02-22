import { UUID } from "crypto";

export class Author {
    name: string;
    username?: string;
    age?: number;
    employed?: boolean;
    id:UUID
}

export class blog{
    id:UUID
    blogId:string;
    blogname:string;
    blogauthor:string;
    bloguser:string;
}