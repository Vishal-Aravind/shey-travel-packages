import React from 'react'
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
import { set } from 'zod';
import { Layout, LayoutDashboard, ListCheck, ListCollapse, ListTodo, ShoppingBag, User2 } from 'lucide-react';
import usersGlobalStore, { IUsersGlobalStore } from '@/global-store/users-store';
import { usePathname } from 'next/navigation';
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import Cookies from "js-cookie"
import { useRouter } from 'next/navigation';
import { toast } from "react-hot-toast";

function SidebarMenuItems({
    openSidebar,
    setOpenSidebar,
}: {
    openSidebar: boolean;
    setOpenSidebar: (open: boolean) => void;
}) {
    const { user } = usersGlobalStore() as IUsersGlobalStore
    const iconsize = 14;
    const pathname = usePathname();
    const router = useRouter();

    const logoutHandler = () => {
        toast.success("Logged out successfully")
        Cookies.remove("jwt_token");
        Cookies.remove("role")
        router.push("/?formType=login");
    }
    const userMenuItems: any = [
        {
            title: 'Dashboard',
            icon: <LayoutDashboard size={iconsize} />,
            path: "/user/dashboard",
        },
        {
            title: 'Packages',
            icon: <ShoppingBag size={iconsize} />,
            path: "/user/packages",
        },
        {
            title: 'Bookings',
            icon: <ListCheck size={iconsize} />,
            path: "/user/bookings",
        },
        {
            title: 'Profile',
            icon: <LayoutDashboard size={iconsize} />,
            path: "/user/profile",
        },
    ];

    const adminMenuItems = [
        {
            title: 'Dashboard',
            icon: <LayoutDashboard size={iconsize} />,
            path: "/admin/dashboard",
        },
        {
            title: 'Packages',
            icon: <ListTodo size={iconsize} />,
            path: "/admin/packages",
        },
        {
            title: 'Bookings',
            icon: <ListCollapse size={iconsize} />,
            path: "/admin/bookings",
        },
        {
            title: 'Members',
            icon: <ListCheck size={iconsize} />,
            path: "/admin/members",
        },
        {
            title: 'Users',
            icon: <User2 size={iconsize} />,
            path: "/admin/users",
        },
    ];

    const menuItems = user?.role === 'admin' ? adminMenuItems : userMenuItems;

    return (
        <div>
            <Sheet open={openSidebar} onOpenChange={setOpenSidebar}>
                <SheetContent>
                    <SheetHeader>
                        <SheetTitle></SheetTitle>
                    </SheetHeader>
                    <div className='flex flex-col gap-12 mt-14 px-7'>
                        {menuItems.map((item: any, index: number) => (
                            <div
                                key={index}
                                className={`p-3 flex items-center gap-3 cursor-pointer ${pathname === item.path ? "bg-gray-100 border border-gray-500 text-primary rounded-lg" : ""
                                    }`}
                                onClick={() => {
                                    setOpenSidebar(false);
                                    router.push(item.path);
                                }}
                            >
                                {item.icon}

                                <h1 className="text-sm">{item.title}</h1>
                            </div>
                        ))}

                        <Button onClick={logoutHandler}>
                            <LogOut />Logout
                        </Button>

                    </div>
                </SheetContent>
            </Sheet>
        </div>
    )
}

export default SidebarMenuItems;