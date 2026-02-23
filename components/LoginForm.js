'use client'

import { login } from '@/actions/auth';
import { useRouter } from "next/navigation";
import { useState } from 'react';

const LoginForm = () => {
    const router = useRouter();
    const [error, setError] = useState(null);

    async function onSubmit(event) {
        event.preventDefault();
        setError(null);
        const fromData = new FormData(event.currentTarget);
        const response = await login(fromData);
        if (response?.error) {
            setError(response.error);
        } else {
            router.push("/");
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
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                <button className="mt-3 bg-blue-500 text-white px-2 py-1 rounded-full cursor-pointer">Sign In</button>
            </div>
        </form>
    )
}

export default LoginForm;
