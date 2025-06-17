import React from 'react';
import Image from 'next/image';

interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url?: string;
  // ...add more fields as needed
}

interface FoodSingleItemProps {
  item: FoodItem;
  onAddToCart?: (item: FoodItem) => void;
}

const FoodSingleItem: React.FC<FoodSingleItemProps> = ({ item, onAddToCart }) => {
  const [adding, setAdding] = React.useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setAdding(true);
    if (onAddToCart) {
      onAddToCart(item);
    } else {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      cart.push({ ...item, quantity: 1 });
      localStorage.setItem('cart', JSON.stringify(cart));
    }
    setTimeout(() => setAdding(false), 500);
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
          <span className="text-lg font-semibold text-orange">Ksh {item.price.toLocaleString()}</span>
        </div>
        <button
          className="bg-orange hover:bg-orange-700 text-white px-6 py-2 rounded disabled:opacity-50 mx-auto"
          onClick={handleAddToCart}
          disabled={adding}
        >
          {adding ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default FoodSingleItem;
