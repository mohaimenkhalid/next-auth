import { signIn } from "@/auth"

export default function SignInWithGoogle() {
    return (
        <form
            action={async () => {
                "use server"
                await signIn("google")
            }}
        >
            <button type="submit" className="bg-blue-500 text-white px-2 py-1 rounded-full cursor-pointer">Signin with Google</button>
        </form>
    )
}