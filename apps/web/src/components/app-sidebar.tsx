"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
    Home,
    
    LayoutGrid,
    Star,
    Users,
    Layers2,
   
    type LucideIcon,
} from "lucide-react"
import { useSidebar } from "@/components/ui/sidebar"

import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import Logout from "./auth/logout"

interface SidebarItem {
    title: string
    href: string
    icon: LucideIcon
    shortcut?: string
}

interface SidebarSection {
    title: string
    items: SidebarItem[]
}

const sidebarData: SidebarSection[] = [
    {
        title: "",
        items: [
            { title: "Home", href: "/dashboard", icon: Home },
            // { title: "Search", href: "/search", icon: Search, shortcut: "" },
        ],
    },
    {
        title: "Projects",
        items: [
            { title: "All projects", href: "/dashboard/all", icon: LayoutGrid },
            { title: "Starred", href: "/dashboard/starred", icon: Star },
            { title: "Shared with me", href: "/dashboard/join", icon: Users },
        ],
    },
    
]

export function AppSidebar() {
    const pathname = usePathname()


    const {
        state,
        open,
        setOpen,
        openMobile,
        setOpenMobile,
        isMobile,
        toggleSidebar,
    } = useSidebar()
    const isActive = (href: string) => {
        
        if (pathname === href) return true
        if (href === "/dashboard") return false
        return pathname.startsWith(href + "/")
    }

    const handleNavClick = () => {
        if (isMobile) {
            setOpenMobile(false)
        }
    }

    return (
        <Sidebar className="sidebar-gradient border-r border-sidebar-border pt font-second ">
            <SidebarHeader className="px-5 py-4 border-b border-sidebar-border">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-lg  flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                        <Layers2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold text-sidebar-foreground font-second">
                        Kanvas
                    </span>
                </Link>
            </SidebarHeader>

            <SidebarContent className= "  px-2 py-14 ">
                {sidebarData.map((section, sectionIndex) => (
                    <SidebarGroup key={sectionIndex} className="mb-2">
                        {section.title && (
                            <SidebarGroupLabel className="px-3 py-2 text-xs text-foreground font-medium tracking-wide uppercase text-sidebar-muted font-second">
                                {section.title}
                            </SidebarGroupLabel>
                        )}

                        <SidebarGroupContent>
                            <SidebarMenu className="space-y-0.5">
                                {section.items.map((item) => {
                                    const Icon = item.icon
                                    const active = isActive(item.href)

                                    return (
                                        <SidebarMenuItem key={item.title}>
                                            <SidebarMenuButton asChild
                                                onClick={handleNavClick}>
                                                <Link
                                                    href={item.href}
                                                    className={`
                            group flex items-center gap-3 px-3 py-2 rounded-lg font-second text-sm font-medium
                            transition-all duration-200 ease-out
                            ${active
                                                        ? "bg-sidebar-accent font-second text-sidebar-item-active"
                                                        : "text-sidebar-foreground/80 hover:bg-sidebar-item-hover font-second hover:text-sidebar-item-active"
                                                        }
                          `}
                                                >
                                                    <Icon
                                                        className={`
                              h-4 w-4 flex-shrink-0 transition-colors duration-200
                              ${active
                                                                ? "text-sidebar-item-active"
                                                                : "text-sidebar-muted group-hover:text-sidebar-item-active"
                                                            }
                            `}
                                                    />

                                                    <span className="flex-1">{item.title}</span>

                                                    {item.shortcut && (
                                                        <span className="text-xs font-normal font-second text-sidebar-muted">
                                                            {item.shortcut}
                                                        </span>
                                                    )}
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    )
                                })}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>
            
                <Logout />
            
        </Sidebar>
    )
}
