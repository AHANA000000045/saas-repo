import CredentialsProvider from "next-auth/providers/credentials";
import User from "@/models/user"
import bcrypt from "bcrypt"
import dbConnect from "@/utils/dbConnect";

import { token } from "@mui/icons-material";
import { pages } from "next/dist/build/templates/app-page";
import { signIn } from "next-auth/react";

export const authOptions={
    session:{
        strategy:'jwt',
    },

    providers:[
        CredentialsProvider({


            async authorize(credentials,req){
                await dbConnect();
                const{email,password}=credentials

                const user=await User.findOne({email:email})

                if(!user || !password){
                    throw new Error(`please log in via the method to use sign in`)
                }

                const isPasswordMatch=await bcrypt.compare(password,user.password)
                if(!isPasswordMatch){
                    throw new Error(`invalid email or password`)
                }

                return user
            }


        })
    ],



    callbacks:{
        jwt:async({token})=>{
            const userByemail=await User.findOne({email:token.email})
            userByemail.password=undefined
            token.user=userByemail;
            return token
        },

        session:async({session,token})=>{
            session.user=token.user
            return session;
        }


    },

    secret:process.env.NEXTAUTH_SECRET,
    pages:
    {
        signIn:"/login"
    }

}