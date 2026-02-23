import { connectToMongo } from "@/libs/mongo";
import mongoClientPromise from "@/libs/mongoClientPromise";
import { userModel } from "@/models/user-model";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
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
                    const user = await userModel.findOne({email: credentials.email}).lean();
                    if (!user) throw new Error("User not found");
                    const isMatchPassword = user.password === credentials.password;
                    if (!isMatchPassword) throw new Error("User or Password is incorrect");
                    return user;
                } catch (error) {
                    throw new Error(error.message);
                }
            }
        })
    ],
})

