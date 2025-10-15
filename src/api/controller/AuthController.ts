import { AuthService } from "../../application/services/AuthService";
import{Request,Response} from "express"

export class AuthController{
    

    constructor(private userService:AuthService){}
    login = async(req:Request,res:Response)=>{
        try{
            const {username,password} = req.body;
            const user = await this.userService.getUser(username,password);

            return res.json(user);
        }catch(error:any){
            return res.status(401).json({message:error.message})
        }
    }
}