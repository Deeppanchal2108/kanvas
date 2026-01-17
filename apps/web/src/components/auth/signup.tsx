"use client"
import React, { useState } from 'react'
import axios, { AxiosError } from 'axios'
import Link from 'next/link'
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
import { useRouter } from 'next/navigation'

function SignUp() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSignUp = async () => {
        if (!name || !email || !password) {
            toast.error("Please fill in all fields")
            return
        }

        setLoading(true)
        try {
            const response = await api.post('/auth/signup', {
                email,
                password,
                name
            })

            toast.success(`Welcome ${response.data.name || name}! Registration successful.`)

            setName("")
            setEmail("")
            setPassword("")

            router.push('/sign-in')
        } catch (error) {
            const err = error as AxiosError<{ message?: string }>

            if (err.response) {
                
                if (err.response.status === 400) {
                    toast.error("User already exists")
                } else if (err.response.status === 500) {
                    toast.error("Internal server error")
                } else {
                    toast.error(err.response.data?.message || "Registration failed")
                }
            } else {
   toast.error("Error: " + err.message)
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className=" flex items-center justify-center bg-secondary pb-4 font-poppins" >
            <Card className="w-full max-w-xs sm:max-w-sm  bg-transparent shadow-none">
               
                <CardContent className="space-y-4 px-0"  >
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                            id="name"
                            type="text"
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            disabled={loading}
                        />
                    </div>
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
                        <Label htmlFor="password">Password</Label>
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
                        onClick={handleSignUp}
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Sign Up"}
                    </Button>


                    <p className="text-center text-sm text-muted-foreground">
                        Already have an account?{' '}
                        <Link href="/sign-in" className="text-primary hover:underline font-medium">
                            Sign in
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}

export default SignUp