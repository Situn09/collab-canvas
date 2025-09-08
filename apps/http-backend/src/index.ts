import express from "express"
import jwt from "jsonwebtoken"
import { middleware } from "./middleware"
import { JWT_SCERET } from "@repo/backend-common/config"
import {CreateUserSchema} from "@repo/common/types"

const app = express()

app.post("/signup",(req,res)=>{
    const data =  CreateUserSchema.safeDecode(req.body);
    if(!data.success){
        res.json({message:"Incorrect inputs"})
        return
    }
    //db call
    res.json({
        userId: "123"
    })
})

app.post("/signin",(req,res)=>{

    const userId = 1;
    const token  = jwt.sign({userId},JWT_SCERET)

    res.json({token})

})

app.post("/room",middleware,(req,res)=>{
//db call
res.json({roomId:123})
})

app.listen(3001)