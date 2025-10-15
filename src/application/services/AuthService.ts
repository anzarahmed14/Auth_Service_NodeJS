import { User } from "../../domain/entities/User";
import { IAuthRepository } from "../../domain/repositories/IAuthRepository";
import { AuthRepository } from "../../infrastructure/repositories/AuthRepository";
import { JwtService } from "../../infrastructure/security/JwtService";

export class AuthService{
    constructor(private authRepository:IAuthRepository){}
    async getUser(userName:string,password:string):Promise<{token:string,user:User}>{
        const pwd = password;
        const user = await this.authRepository.getUser(userName,password);


        if(!user) throw new Error("Invalid Credential")
        if(user.password !== pwd && user.name !== userName){
            throw new Error('Invalid credentials')
        }

        const token = JwtService.generateToken({
            id:user.id,
            email:user.email,
            role:user.role || 'user'
        });

        return {
            token,
            user:{
                id:user.id,
                email:user.email,
                name:user.name,
                role:user.role || 'user',
                password:user.password,
                isActive:user.isActive
            }
        };

    }
}