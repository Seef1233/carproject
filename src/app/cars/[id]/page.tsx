"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

interface Car {
    id: number;
    name: string;
    price: number;
    image: string; // main image
    images?: string[]; // additional images
    kilometers?: string;
    year?: string;
    power?: string;
    fuel?: string;
    transmission?: string;
    description?: string;
}

export default function CarDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const [car, setCar] = useState<Car | null>(null);

    useEffect(() => {
        const storedCars = localStorage.getItem("cars");
        if (!storedCars) return;

        const cars: Car[] = JSON.parse(storedCars);
        const found = cars.find((c) => c.id.toString() === id);

        if (found) {
            setCar(found);
        } else {
            router.push("/");
        }
    }, [id, router]);

    if (!car) return null;

    return (
        <main className="p-6 bg-[#0d1117] text-white min-h-screen">
            <Navbar />

            <div className="max-w-3xl mx-auto bg-[#161b22] shadow p-6 rounded mt-6">
                {/* Main image */}
                <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-64 object-cover rounded mb-4"
                />

                {/* Name & price */}
                <h1 className="text-2xl font-bold mb-2">{car.name}</h1>
                <p className="text-green-400 font-semibold text-xl mb-4">
                    ${car.price.toLocaleString()}
                </p>

                {/* Specifications */}
                <h2 className="text-lg font-semibold mb-2">Specifications</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Kilometers:</strong> {car.kilometers || "-"}</div>
                    <div><strong>Year:</strong> {car.year || "-"}</div>
                    <div><strong>Fuel:</strong> {car.fuel || "-"}</div>
                    <div><strong>Power:</strong> {car.power || "-"}</div>
                    <div><strong>Transmission:</strong> {car.transmission || "-"}</div>
                </div>

                {/* Gallery using react-image-gallery */}
                {car.images && car.images.length > 0 && (
                    <div className="mt-8">
                        <h2 className="text-lg font-semibold mb-4">Gallery</h2>

                        <ImageGallery
                            items={car.images.map((img) => ({
                                original: img,
                                thumbnail: img,
                            }))}
                            showPlayButton={false}
                            showFullscreenButton={true}
                            showThumbnails={true}
                            showIndex={true}
                        />
                    </div>
                )}

                {/* Description */}
                {car.description && (
                    <div className="mt-8">
                        <h2 className="text-lg font-semibold mb-2">Description</h2>
                        <p className="text-gray-300 leading-relaxed">{car.description}</p>
                    </div>
                )}
            </div>
        </main>
    );
}
