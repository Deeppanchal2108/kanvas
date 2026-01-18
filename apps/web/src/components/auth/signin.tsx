"use client"
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import {
    Card,
    CardContent,
  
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

            router.push("/dashboard");
            toast.success(`Welcome back, ${data.name}!`);


            setEmail("");
            setPassword("");

            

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
        
            <div className="flex items-center justify-center bg-secondary pb-4 font-poppins">
            <Card className="w-full max-w-xs sm:max-w-sm bg-transparent shadow-none">
                    <CardContent className="space-y-4 px-0">

                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="xyz@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={loading}
                            />
                        </div>

                        <div className="space-y-2">
                           
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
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

                        <p className="text-center text-sm text-muted-foreground">
                            Don&apos;t have an account?{" "}
                            <Link
                                href="/sign-up"
                                className="text-primary hover:underline font-medium"
                            >
                                Sign up
                            </Link>
                        </p>
                    </CardContent>
                </Card>
            </div>)
    
}

export default SignIn