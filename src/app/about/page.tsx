"use client";

import Link from "next/link";

export default function AboutPage() {
    return (
        <main
            className="relative min-h-screen flex items-center justify-center px-4 py-16 text-gray-900"
            style={{
                backgroundImage: "url('/autoconcept.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        >
            {/* Semi-transparent background overlay */}
            <div className="absolute inset-0 bg-white/5 z-0" />

            {/* Main content */}
            <div className="relative z-10 max-w-3xl w-full bg-gray-200/90 shadow-2xl rounded-xl p-10 space-y-6 border border-gray-300">
                <h1 className="text-3xl font-bold text-center text-blue-700">About Our Company</h1>

                <p className="text-lg leading-relaxed text-gray-800">
                    Welcome to <strong>AutoConcept</strong>, your trusted destination for showcasing and discovering
                    high-quality cars. We help users list, explore, and connect around vehicles through a professional
                    and user-friendly platform.
                </p>

                <hr className="border-gray-400" />

                <div className="space-y-2 text-gray-900">
                    <p>
                        <span className="font-semibold text-pink-600">📍 Address:</span>{" "}
                        123 Auto Street, Car City, XY 45678
                    </p>
                    <p>
                        <span className="font-semibold text-pink-600">📞 Phone:</span>{" "}
                        +1 (800) 123-4567
                    </p>
                    <p>
                        <span className="font-semibold text-pink-600">✉️ Email:</span>{" "}
                        contact@autoconcept.com
                    </p>
                </div>

                <div className="pt-4">
                    <Link
                        href="/"
                        className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </main>
    );
}
