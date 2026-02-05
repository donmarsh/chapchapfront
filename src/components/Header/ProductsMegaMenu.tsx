"use client";
import React from "react";
import Link from "next/link";
import {

    FaBox,

} from "react-icons/fa";


interface ProductsMegaMenuProps {
    closeMenu: () => void;
    categories: Category[];
}
interface Category {
    id: number;
    name: string;
    image_url?: string;
    count?: number;
    product_sub_categories?: { id: number; name: string; image_url?: string; count?: number }[];
}



const ProductsMegaMenu: React.FC<ProductsMegaMenuProps> = ({ closeMenu, categories }) => {
    return (
        <div className="bg-white w-full py-12 px-6 md:px-12 shadow-2xl overflow-y-auto max-h-[75vh]">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {categories?.map((category, index) => (
                    <div key={index} className="flex flex-col gap-4 group">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-100 shadow-sm">
                                {category.image_url ? (
                                    <img src={category.image_url} alt={category.name} className="w-6 h-6 object-contain" />
                                ) : (
                                    <FaBox className="text-orange" />
                                )}
                            </div>
                            <h3 className="font-bold text-dark text-[17px] group-hover:text-red transition-colors whitespace-nowrap">
                                <Link
                                    href={`/products?category=${category.name}`}
                                    onClick={closeMenu}
                                    className="text-gray-500 hover:text-red transition-all duration-200 text-[14px] inline-block hover:translate-x-1"
                                >
                                    {category.name}
                                </Link>
                            </h3>
                        </div>
                        <ul className="flex flex-col gap-2 pl-[52px]">
                            {category.product_sub_categories?.map((sub, subIndex) => (
                                <li key={subIndex}>
                                    <Link
                                        href={`/products?category=${category.name}&sub_category=${sub.name}`}
                                        onClick={closeMenu}
                                        className="text-gray-500 hover:text-red transition-all duration-200 text-[14px] inline-block hover:translate-x-1"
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

export default ProductsMegaMenu;
