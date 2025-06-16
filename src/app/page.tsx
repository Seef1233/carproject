"use client";

import React, { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

interface Car {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function Home() {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("cars");
    if (stored) setCars(JSON.parse(stored));

    setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    setHydrated(true); // الصفحة جاهزة للتفاعل مع localStorage
  }, []);

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this car?")) {
      const updated = cars.filter((car) => car.id !== id);
      setCars(updated);
      localStorage.setItem("cars", JSON.stringify(updated));
    }
  };

  return (
      <main className="p-6 bg-black min-h-screen text-white">
        <Navbar />
        <h1 className="text-3xl font-bold mb-6">🚗 Cars for Sale</h1>

        {cars.length === 0 ? (
            <p className="text-gray-400">No cars have been added yet.</p>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cars.map((car) => (
                  <div
                      key={car.id}
                      className="border rounded-lg shadow p-4 bg-gray-900 hover:shadow-lg transition relative"
                  >
                    <Link href={`/cars/${car.id}`}>
                      <img
                          src={car.image}
                          alt={car.name}
                          className="w-full h-48 object-cover rounded cursor-pointer"
                      />
                    </Link>
                    <h2 className="text-xl font-semibold mt-2">{car.name}</h2>
                    <p className="text-green-400 font-bold mt-1">
                      ${car.price.toLocaleString()}
                    </p>

                    {/* ✅ لا تظهر الأزرار إلا إذا كانت الصفحة محمّلة والمستخدم مسجّل دخول */}
                    {hydrated && isLoggedIn && (
                        <div className="flex gap-2 mt-4">
                          <button
                              onClick={() => handleDelete(car.id)}
                              className="bg-red-600 hover:bg-red-700 px-3 py-1 text-sm rounded"
                          >
                            Delete
                          </button>

                          <Link
                              href={{
                                pathname: "/add-car",
                                query: { editId: car.id },
                              }}
                          >
                            <button className="bg-blue-600 hover:bg-blue-700 px-3 py-1 text-sm rounded">
                              Edit
                            </button>
                          </Link>
                        </div>
                    )}
                  </div>
              ))}
            </div>
        )}
      </main>
  );
}
