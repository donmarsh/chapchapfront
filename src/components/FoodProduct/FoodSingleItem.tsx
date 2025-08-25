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
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 w-full flex flex-col">
      <div className="relative w-full h-56">
        <Image
          src={item.image_url ? item.image_url : '/placeholder-food.jpg'}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 400px"
          priority
        />
      </div>
      <div className="p-4 flex flex-col flex-1 items-start">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h3>
        <p className="mb-2 text-gray-700">{item.description}</p>
        <div className="mb-4 w-full flex items-center">
          <span className="text-lg font-semibold text-orange">Ksh {item.gross_price.toLocaleString()}</span>
        </div>
        <div className="flex gap-2 w-full mt-auto">
          <button
            className="flex-1 bg-orange hover:bg-orange-700 text-white px-4 py-3 rounded-lg disabled:opacity-50 text-center"
            onClick={handleAddToCart}
            disabled={adding}
          >
            {adding ? 'Adding...' : 'Buy'}
          </button>
          <button
            onClick={handleAddToWishlist}
            className="flex-1 border border-orange text-orange px-4 py-3 rounded-lg hover:bg-orange hover:text-white transition-colors flex items-center justify-center gap-2"
          >
            Wishlist
          </button>
        </div>
      </div>
    </div>
  );
};

export default FoodSingleItem;
