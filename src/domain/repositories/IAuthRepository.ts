import { User } from "../entities/User";

export interface IAuthRepository{
    getUser(username:string,password:string):Promise<User|null>
}