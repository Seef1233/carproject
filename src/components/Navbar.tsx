"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
    const router = useRouter();
    const pathname = usePathname();

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const logged = localStorage.getItem("isLoggedIn") === "true";
        setIsLoggedIn(logged);
        setHydrated(true);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        setIsLoggedIn(false);
        router.push("/login");
    };

    const linkStyle = (path: string) =>
        pathname === path
            ? "text-blue-400 underline"
            : "hover:text-blue-400 transition";

    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-md mb-6">
            {/* Logo + Title */}
            <h1 className="text-xl font-bold flex items-center gap-2">
                🚘 <span className="hidden sm:inline">Show-page</span>
            </h1>

            {/* Navigation Links */}
            {hydrated && (
                <div className="space-x-4 text-sm sm:text-base">
                    <Link href="/" className={linkStyle("/")}>
                        Home
                    </Link>

                    <Link href="/about" className={linkStyle("/about")}>
                        About
                    </Link>

                    {isLoggedIn && (
                        <Link href="/add-car" className={linkStyle("/add-car")}>
                            Add Car
                        </Link>
                    )}

                    {isLoggedIn ? (
                        <button
                            onClick={handleLogout}
                            className="hover:text-red-400 transition"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link href="/login" className={linkStyle("/login")}>
                            Login
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
}
