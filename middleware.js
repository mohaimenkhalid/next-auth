import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

// যেসব route-এ logged in user যেতে পারবে না (auth pages)
const authRoutes = ["/login", "/register"];

// যেসব route-এ login ছাড়া যাওয়া যাবে না (protected pages)
const protectedRoutes = ["/profile"];

export async function middleware(req) {
    const token = await getToken({
        req,
        secret: process.env.AUTH_SECRET,
    });

    const isLoggedIn = !!token;
    const { pathname } = req.nextUrl;
    const isAuthRoute = authRoutes.includes(pathname);
    const isProtectedRoute = protectedRoutes.some((route) =>
        pathname.startsWith(route)
    );

    // যদি user logged in থাকে এবং login/register page-এ যেতে চায়
    if (isLoggedIn && isAuthRoute) {
        // তাহলে home page-এ redirect করো
        return NextResponse.redirect(new URL("/", req.nextUrl));
    }

    // যদি user logged in না থাকে এবং protected page-এ যেতে চায়
    if (!isLoggedIn && isProtectedRoute) {
        // login page-এ redirect করো, login এর পর আবার সেই page-এ ফিরে আসবে
        const loginUrl = new URL("/login", req.nextUrl);
        loginUrl.searchParams.set("callbackUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
}

// middleware কোন কোন route-এ চলবে তা config করা
export const config = {
    matcher: [
        // API routes এবং static files বাদ দিয়ে সব জায়গায় চলবে
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};

