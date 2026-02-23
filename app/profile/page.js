import {auth} from '@/auth'
export default async function ProfilePage() {
    const session = await auth()
    return (
        <>
            <div className="flex flex-col items-center justify-center p-6">
                Profile Page
                <div>{session?.user?.name}</div>
            </div>
        </>
    )
}