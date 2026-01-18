
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import jwt from "jsonwebtoken"
import { JwtPayload } from 'jsonwebtoken'
import { jwtVerify } from "jose";


export default async function middleware(req:NextRequest) {
    const { pathname } = req.nextUrl

    const authHeader = req.cookies.get("_secure")?.value;
    // console.log("Auth Header:", authHeader);
    let token = authHeader;




    let isAuthenticated = false;

    if (token) {
        // try {
            // const verified = await jwtVerify(token, new TextEncoder().encode("jwt_secret_hardcoded")) as JwtPayload;
             isAuthenticated = true;


        // } catch (err) {
        //    console.log("JWT verification failed:", err);
        //     isAuthenticated = false;
        // }
    }

    // console.log("Middleware running for path:", pathname, "Authenticated:", isAuthenticated);
    if (pathname === "/ws-path") {
        if (!isAuthenticated) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }


        const WS_BASE_URL = process.env.NEXT_PUBLIC_WS_BASE_URL;

        if (!WS_BASE_URL) {
            throw new Error("NEXT_PUBLIC_WS_BASE_URL is not defined");
        }

        const wsUrl = `${WS_BASE_URL}?token=${token}`;

        return NextResponse.json({ wsUrl });
    }

    if (isAuthenticated && (pathname === "/sign-in" || pathname === "/sign-up")) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    if (!isAuthenticated && pathname.startsWith("/dashboard")) {
        return NextResponse.redirect(new URL("/sign-in", req.url));
    }

    return NextResponse.next();
}



export const config = {
    matcher: [
        "/sign-in",
        "/sign-up",
        "/dashboard/:path*", 
        "/ws-path", 
    ],
}