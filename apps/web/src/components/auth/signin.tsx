"use client"
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {

    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from 'sonner'
import api from '@/lib/api'
import{ useRouter} from "next/navigation"


function SignIn() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSignIn = async () => {
        if (!email || !password) {
            toast.error("Please fill in all fields");
            return;
        }

        setLoading(true);

        try {
            const response = await api.post(
                "/auth/login",
                { email, password },
                { withCredentials: true } 
            );

            const data = response.data;

            // Store access token
            if (data.token) {
                localStorage.setItem("accessToken", data.token);
            }

            toast.success(`Welcome back, ${data.name}!`);

            setEmail("");
            setPassword("");

            router.push("/dashboard");

        } catch (error: any) {
            // Handle axios errors
            const message =
                error.response?.data?.message ||
                error.message ||
                "Login failed";

            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSignIn()
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
                    <CardDescription>
                        Enter your credentials to sign in to your account
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={loading}
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="password">Password</Label>
                            <a
                                href="#"
                                className="text-sm text-blue-600 hover:underline"
                                onClick={(e) => {
                                    e.preventDefault()
                                    toast.info("Password reset feature coming soon!")
                                }}
                            >
                                Forgot password?
                            </a>
                        </div>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyPress={handleKeyPress}
                            disabled={loading}
                        />
                    </div>
                    <Button
                        className="w-full"
                        onClick={handleSignIn}
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                    <div className="text-center text-sm text-gray-600">
                        Don't have an account?{' '}
                        <a
                            href="#"
                            className="text-blue-600 hover:underline font-medium"
                            onClick={(e) => {
                                e.preventDefault()
                                // Navigate to sign up page
                                // Example: router.push('/signup')
                            }}
                        >
                            Sign up
                        </a>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default SignIn