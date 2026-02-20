import {auth} from '@/auth'
import {SignOut} from "@/components/SignOut";

export const Navbar = async () => {
    const session = await auth()
    return (
        <>
            <div className="flex justify-between bg-gray-300 p-2">
                <h1 className="text-2xl">Next Auth</h1>
                <div className="flex justify-between items-center gap-x-2">
                    <div>{session?.user.name}</div>
                    <SignOut />
                </div>
            </div>
        </>
    )
}
