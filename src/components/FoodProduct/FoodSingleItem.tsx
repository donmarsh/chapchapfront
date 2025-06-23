import React from 'react';
import Image from 'next/image';
import { FoodItem } from '@/types/FoodItem';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/redux/store';
import { addItemToCart } from '@/redux/features/cart-slice';
import { addItemToWishlist } from '@/redux/features/wishlist-slice';

interface FoodSingleItemProps {
  item: FoodItem;
}

const FoodSingleItem: React.FC<FoodSingleItemProps> = ({ item }) => {
  const [adding, setAdding] = React.useState(false);
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setAdding(true);
    dispatch(addItemToCart({ ...item, quantity: 1 }));
    setTimeout(() => setAdding(false), 500);
  };

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addItemToWishlist({ ...item, quantity: 1 }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 max-w-md mx-auto">
      <div className="relative h-56">
        <Image
          src={item.image_url ? item.image_url : '/placeholder-food.jpg'}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
          priority
        />
      </div>
      <div className="p-4 flex flex-col items-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h3>
        <p className="mb-2 text-gray-700">{item.description}</p>
        <div className="mb-4 w-full flex items-center">
          <span className="text-lg font-semibold text-orange">Ksh {item.gross_price.toLocaleString()}</span>
        </div>
        <div className="flex gap-2">
          <button
            className="bg-orange hover:bg-orange-700 text-white px-6 py-2 rounded disabled:opacity-50"
            onClick={handleAddToCart}
            disabled={adding}
          >
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>
        <button
        onClick={handleAddToWishlist}
        className="flex-1 border border-orange text-orange px-6 py-3 rounded-lg hover:bg-orange hover:text-white transition-colors flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
        </svg>
        Wishlist
      </button>
        </div>
      </div>
    </div>
  );
};

export default FoodSingleItem;
