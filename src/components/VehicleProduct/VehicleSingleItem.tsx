import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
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
    image_urls: string[];
}

interface VehicleSingleItemProps {
    item: Vehicle;
}

const VehicleSingleItem: React.FC<VehicleSingleItemProps> = ({ item }) => {
    console.log(JSON.stringify(item));
    const imageUrl = item.image_urls[0];
    console.log(imageUrl);

    return (
        <Link
            href={`/vehicles/${item.id}`}
            className="group"
        >
            <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="relative h-48">
                    <Image
                        src={imageUrl ? `${imageUrl}` : '/placeholder-vehicle.jpg'}
                        alt={`${item.make} ${item.model}`}
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="p-2">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {item.make} {item.model}
                    </h3>
                    <div className="space-y-2">
                        <p className="text-xl font-bold text-orange">
                            {item.currency} {item.price.toLocaleString()}
                        </p>
                        <div className="grid grid-cols-1 gap-1 md:grid-cols-1 sm:grid-cols-1 text-sm text-gray-600">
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
