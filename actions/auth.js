"use server"
import { signIn } from "@/auth"

export async function login(formData) {
    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirect: false
        });
    } catch (error) {
        throw error;
    }
}