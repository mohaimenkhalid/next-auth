import SignInWithGoogle from "@/components/SignInWithGoogle";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
    return (
        <>
           <div className="flex flex-col items-center justify-center p-6">
                <LoginForm />
               --------------------------------------
               <SignInWithGoogle />
           </div>
        </>
    )
}