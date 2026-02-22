import {auth} from '@/auth'
import {SignOut} from "@/components/SignOut";
import Link from "next/link";

export const Navbar = async () => {
    const session = await auth()
    return (
        <>
            <div className="flex justify-between bg-gray-300 p-2">
                <Link href='/' className="text-2xl">Next Auth</Link>
                <div className="flex justify-between items-center gap-x-2">
                    <div>{session?.user.name}</div>
                    {
                        session?.user.name ? <SignOut /> :
                            <Link href="/login" type="submit" className="bg-blue-500 text-white px-2 py-1 rounded-full cursor-pointer">Login</Link>

                    }

                </div>
            </div>
        </>
    )
}
