import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface VehicleImage {
    id: number;
    image_url: string;
}

interface Vehicle {
    id: string;
    make: string;
    model: string;
    registration_year: number;
    price: number;
    currency: string;
    mileage: number;
    fuel_type: string;
    transmission: string;
    vehicle_images: VehicleImage[];
}

interface VehicleSingleItemProps {
    item: Vehicle;
}

const VehicleSingleItem: React.FC<VehicleSingleItemProps> = ({ item }) => {
    console.log(JSON.stringify(item));
    const imageUrl = item.vehicle_images?.[0]?.image_url;
    console.log(imageUrl);

    return (
        <Link
            href={`/vehicles/${item.id}`}
            className="group"
        >
            <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="relative h-48">
                    <Image
                        src={imageUrl ? `${process.env.NEXT_PUBLIC_API_URL}${imageUrl}` : '/placeholder-vehicle.jpg'}
                        alt={`${item.make} ${item.model}`}
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {item.make} {item.model}
                    </h3>
                    <div className="space-y-2">
                        <p className="text-xl font-bold text-orange">
                            {item.currency} {item.price.toLocaleString()}
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                            <p>Registration: {item.registration_year}</p>
                            <p>Mileage: {item.mileage.toLocaleString()} km</p>
                            <p>Fuel: {item.fuel_type}</p>
                            <p>Transmission: {item.transmission}</p>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default VehicleSingleItem;
