
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import jwt from "jsonwebtoken"
import { JwtPayload } from 'jsonwebtoken'
import { jwtVerify } from "jose";


export default async function middleware(req:NextRequest) {
    const { pathname } = req.nextUrl

    const authHeader = req.headers.get("authorization");
    let token = null;

    if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.split(" ")[1];
    }
    token ='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ZDIyMWY1YS05OTJhLTQ0NDAtYTM3Ni04NTBiZDRjNmZlZjQiLCJpYXQiOjE3NjM3OTMxOTEsImV4cCI6MTc2NDM5Nzk5MX0.hSFjDCHd_H7udUf17KMCNvoxIGUHI-Uur4OB20pQEvk'

    let isAuthenticated = false;

    if (token) {
        try {
            const verified = await jwtVerify(token, new TextEncoder().encode("jwt_secret_hardcoded")) as JwtPayload;
            if (verified) isAuthenticated = true;


        } catch (err) {
           console.log("JWT verification failed:", err);
            isAuthenticated = false;
        }
    }

    console.log("Middleware running for path:", pathname, "Authenticated:", isAuthenticated);
    if (pathname === "/ws-path") {
        if (!isAuthenticated) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const wsUrl = `${`ws://localhost:8080`}?token=${"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI5ZDIyMWY1YS05OTJhLTQ0NDAtYTM3Ni04NTBiZDRjNmZlZjQiLCJpYXQiOjE3NjM3OTMxOTEsImV4cCI6MTc2NDM5Nzk5MX0.hSFjDCHd_H7udUf17KMCNvoxIGUHI-Uur4OB20pQEvk"}`;
        return NextResponse.json({ wsUrl });
    }

    if (isAuthenticated && (pathname === "/signin" || pathname === "/signup")) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    if (!isAuthenticated && pathname.startsWith("/dashboard")) {
        return NextResponse.redirect(new URL("/signin", req.url));
    }

    return NextResponse.next();
}



export const config = {
    matcher: [
        "/signin",
        "/signup",
        "/dashboard/:path*", 
        "/ws-path", 
    ],
}