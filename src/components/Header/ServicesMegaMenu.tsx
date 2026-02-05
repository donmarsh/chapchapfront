"use client";
import React from "react";
import Link from "next/link";
import {
    FaTools,
} from "react-icons/fa";


interface ServicesMegaMenuProps {
    closeMenu: () => void;
    categories: ServiceCategory[];
}
interface ServiceCategory {
    id: number;
    name: string;
    image_url?: string;
    description: string;
    sub_services?: { id: number; name: string; image_url?: string; description?: string }[];
}
const ServicesMegaMenu: React.FC<ServicesMegaMenuProps> = ({ closeMenu, categories }) => {
    return (
        <div className="bg-white py-10 px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
                {categories?.map((category, index) => (
                    <div key={index} className="flex flex-col gap-3 group">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center text-lg transition-transform duration-300 group-hover:scale-110 shadow-sm">
                                {category.image_url ? (
                                    <img src={category.image_url} alt={category.name} className="w-6 h-6 object-contain" />
                                ) : (
                                    <FaTools className="text-yellow-600" />
                                )}
                            </div>
                            <h3 className="font-bold text-dark text-[16px] group-hover:text-red transition-colors whitespace-nowrap">
                                <Link
                                    href={`/services?category=${category.name}`}
                                    onClick={closeMenu}
                                    className="text-gray-500 hover:text-red transition-all duration-200 text-[13px] inline-block hover:translate-x-1"
                                >
                                    {category.name}
                                </Link>
                            </h3>
                        </div>
                        <ul className="flex flex-col gap-1.5 pl-[48px]">
                            {category.sub_services?.map((sub, subIndex) => (
                                <li key={subIndex}>
                                    <Link
                                        href={`/services?category=${category.name}&subcategory=${sub.name}`}
                                        onClick={closeMenu}
                                        className="text-gray-500 hover:text-red transition-all duration-200 text-[13px] inline-block hover:translate-x-1"
                                    >
                                        {sub.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ServicesMegaMenu;
