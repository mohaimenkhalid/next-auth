import NextAuth from "next-auth"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { MongoDBAdapter } from "@auth/mongodb-adapter"
import mongoClientPromise from "@/libs/mongoClientPromise";
export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: MongoDBAdapter(mongoClientPromise),
    providers: [
        Google({ clientId: process.env.AUTH_GOOGLE_ID, clientSecret: process.env.AUTH_GOOGLE_SECRET }),
        Credentials({
            credentials: {
                email: {},
                password: {},
            },
            authorize: async (credentials) => {
                console.log(credentials)
            }
        })
    ],
})
