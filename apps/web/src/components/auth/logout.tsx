"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import api from "@/lib/api";
import { Button } from "@/components/ui/button"


function Logout() {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await api.post(
                "/auth/logout",
            );

            toast.success("Logged out successfully");
            router.push("/");
        } catch (error) {
            toast.error("Failed to logout");
        }
    };

    return (
        <Button
            
            className="mx-4 my-2 font-second cursor-pointer"
            onClick={handleLogout}
        >
            Logout
        </Button>
    );
}

export default Logout;
