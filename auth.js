import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import mongoClientPromise from "@/libs/mongoClientPromise";
import {userModel} from "@/models/user-model";
import {connectToMongo} from "@/libs/mongo";
export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: MongoDBAdapter(mongoClientPromise),
    session: {
        strategy: 'jwt'
    },
    providers: [
        Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET
        }),
        Credentials({
            credentials: {
                email: {},
                password: {},
            },
            async authorize(credentials) {
                if (credentials === null) return null;
                await connectToMongo()
                try {
                    const user = await userModel.findOne({email: credentials.email});
                    if (!user) throw new Error("User not found");
                    const isMatchPassword = user.password === credentials.password;
                    if (!isMatchPassword) throw new Error("User or Password is incorrect");
                    return user;
                } catch (error) {
                    throw new Error(error);
                }
            }
        })
    ],
})

