import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "super_secret_super_key_super_secret_super_key"

export class JwtService{
    static generateToken(payload:object):string{
        return jwt.sign(payload, SECRET,{expiresIn:"1h"});
    }

    static verifyToken(token:string):any{
        return jwt.verify(token,SECRET)
    }
}