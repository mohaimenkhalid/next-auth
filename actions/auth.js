"use server"
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function login(formData) {
    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirect: false
        });
        return { success: true };
    } catch (error) {
        if (error instanceof AuthError) {
            return { error: error.cause?.err?.message || "Invalid credentials" };
        }
        return { error: "Something went wrong. Please try again." };
    }
}