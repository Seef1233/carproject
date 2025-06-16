"use client";

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";

interface Car {
    id: number;
    name: string;
    price: number;
    image: string;
    description?: string;
    kilometers?: string;
    year?: string;
    fuel?: string;
    power?: string;
    transmission?: string;
}

export default function AddCarPage() {
    const router = useRouter();
    const params = useSearchParams();
    const editId = params.get("editId");

    const [cars, setCars] = useState<Car[]>([]);
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [previewImages, setPreviewImages] = useState<string[]>([]);
    const [description, setDescription] = useState("");
    const [kilometers, setKilometers] = useState("");
    const [year, setYear] = useState("");
    const [fuel, setFuel] = useState("");
    const [power, setPower] = useState("");
    const [transmission, setTransmission] = useState("");

    const [authorized, setAuthorized] = useState(false);
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        setAuthorized(isLoggedIn);
        setHydrated(true);
        if (!isLoggedIn) router.replace("/login");
    }, [router]);

    useEffect(() => {
        const stored = localStorage.getItem("cars");
        if (!stored) return;
        const parsed: Car[] = JSON.parse(stored);
        setCars(parsed);

        if (editId) {
            const carToEdit = parsed.find((c) => c.id.toString() === editId);
            if (carToEdit) {
                setName(carToEdit.name);
                setPrice(carToEdit.price.toString());
                setImage(carToEdit.image);
                setDescription(carToEdit.description || "");
                setKilometers(carToEdit.kilometers || "");
                setYear(carToEdit.year || "");
                setFuel(carToEdit.fuel || "");
                setPower(carToEdit.power || "");
                setTransmission(carToEdit.transmission || "");
            }
        }
    }, [editId]);

    const handleMainImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => setImage(reader.result as string);
        reader.readAsDataURL(file);
    };

    const handleExtraImagesPreview = (e: ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const limited = Array.from(files).slice(0, 5);
        const promises = limited.map(
            (file) =>
                new Promise<string>((resolve) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result as string);
                    reader.readAsDataURL(file);
                })
        );

        Promise.all(promises).then(setPreviewImages);
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!authorized) return;

        const updatedCar: Car = {
            id: editId ? Number(editId) : Date.now(),
            name,
            price: Number(price),
            image,
            description,
            kilometers,
            year,
            fuel,
            power,
            transmission,
        };

        const updatedCars = editId
            ? cars.map((c) => (c.id.toString() === editId ? updatedCar : c))
            : [...cars, updatedCar];

        try {
            localStorage.setItem("cars", JSON.stringify(updatedCars));
            router.push("/");
        } catch (error) {
            alert("Storage limit exceeded. Please reduce image size or entries.");
        }
    };

    if (!hydrated || !authorized) return null;

    return (
        <main className="bg-[#1a1a1a] text-white min-h-screen py-10">
            <Navbar />
            <div className="max-w-3xl mx-auto bg-[#2c2c2c] p-8 rounded-lg shadow-lg">
                <h1 className="text-3xl font-bold text-cyan-400 mb-6 text-center">
                    {editId ? "Edit Car" : "Add a New Car"}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <label className="block mb-1 text-sm">Car Name</label>
                            <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full p-2 rounded bg-[#3a3a3a]" />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">Price ($)</label>
                            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-full p-2 rounded bg-[#3a3a3a]" />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">Kilometers</label>
                            <input value={kilometers} onChange={(e) => setKilometers(e.target.value)} className="w-full p-2 rounded bg-[#3a3a3a]" />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">Year</label>
                            <input value={year} onChange={(e) => setYear(e.target.value)} className="w-full p-2 rounded bg-[#3a3a3a]" />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">Fuel</label>
                            <input value={fuel} onChange={(e) => setFuel(e.target.value)} className="w-full p-2 rounded bg-[#3a3a3a]" />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">Power</label>
                            <input value={power} onChange={(e) => setPower(e.target.value)} className="w-full p-2 rounded bg-[#3a3a3a]" />
                        </div>
                        <div>
                            <label className="block mb-1 text-sm">Transmission</label>
                            <input value={transmission} onChange={(e) => setTransmission(e.target.value)} className="w-full p-2 rounded bg-[#3a3a3a]" />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Main Image</label>
                        <input type="file" accept="image/*" onChange={handleMainImageUpload} className="w-full text-sm" />
                        {image && <img src={image} alt="Main car image" className="mt-2 h-40 w-full object-cover rounded" />}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Preview Extra Images (up to 5, not saved)</label>
                        <input type="file" accept="image/*" multiple onChange={handleExtraImagesPreview} className="w-full text-sm" />
                        {previewImages.length > 0 && (
                            <div className="grid grid-cols-2 gap-2 mt-3">
                                {previewImages.map((img, idx) => (
                                    <img key={idx} src={img} alt={`Preview ${idx}`} className="rounded h-24 object-cover" />
                                ))}
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block mb-1 text-sm">Description</label>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="w-full p-2 rounded bg-[#3a3a3a]" />
                    </div>

                    <div className="flex justify-between gap-4">
                        <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 py-2 rounded font-semibold">
                            {editId ? "Update Car" : "Save Car"}
                        </button>
                        <button type="button" onClick={() => router.push("/")} className="w-full bg-gray-600 hover:bg-gray-700 py-2 rounded font-semibold">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}
