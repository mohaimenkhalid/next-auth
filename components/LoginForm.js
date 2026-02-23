'use client'

import {login} from '@/actions/auth'
import {useRouter} from "next/navigation";
const LoginForm = () => {
    const router = useRouter();
    async function onSubmit(event) {
        event.preventDefault();
        const fromData = new FormData(event.currentTarget);
        const response = await login(fromData)
        console.log(response)
        if(!!response.error) {
            console.log(response.error)
        } else {
            router.push("/")
        }
    }
    return (
        <form
            onSubmit={onSubmit}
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
    )
}

export default LoginForm;
