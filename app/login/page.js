import { signIn } from "@/auth"
import SignInWithGoogle from "@/components/SignInWithGoogle";

export default function LoginPage() {
    return (
        <>
            <form
                action={async (formData) => {
                    "use server"
                    console.log(formData)
                    await signIn("credentials", formData)
                }}
                className="flex justify-center"
            >
                <div className="flex flex-col items-center justify-center w-[200px]">
                    <label>
                        Email
                        <input name="email" type="email" className="border border-1" />
                    </label>
                    <label>
                        Password
                        <input name="password" type="password" className="border border-1" />
                    </label>
                    <button className="mt-3 bg-blue-500 text-white px-2 py-1 rounded-full cursor-pointer">Sign In</button>
                </div>
            </form>
            <SignInWithGoogle />
        </>
    )
}