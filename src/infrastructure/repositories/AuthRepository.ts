import axios from "axios";
import { User } from "../../domain/entities/User";
import { IAuthRepository } from "../../domain/repositories/IAuthRepository";

export class AuthRepository implements IAuthRepository{

    private userServiceURL = process.env.USER_SERVICE_URL || "http.//localhost:8000/api/users";
    async getUser(username:string,password:string) {

        try{
            const res = await axios.post(`${this.userServiceURL}/getUserByName`,{
                name:username,
                password:password
            });
            return res.data;
        }catch(err){
            console.error("Error fetching user by name",err)
        }
    }

    
}