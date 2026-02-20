import { signOut } from "@/auth"

export function SignOut() {
    return (
        <form
            action={async () => {
                "use server"
                await signOut()
            }}
        >
            <button type="submit" className="bg-red-500 text-white px-2 py-1 rounded-full cursor-pointer">Sign Out</button>
        </form>
    )
}