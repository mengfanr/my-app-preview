import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { ArrowLeft, ShoppingCart, Minus, Plus } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, cart } = useStore();
  const product = products.find(p => p.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) return <div>商品不存在</div>;

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleAdd = () => {
    if (quantity < product.stock) setQuantity(q => q + 1);
  };
  const handleSub = () => {
    if (quantity > 1) setQuantity(q => q - 1);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert('已加入购物车');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="fixed top-0 left-0 right-0 max-w-md mx-auto z-50 p-4 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <button onClick={() => navigate(-1)} className="w-8 h-8 rounded-full bg-black/30 flex items-center justify-center text-white">
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="w-full aspect-square bg-white">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      <div className="bg-white p-4 mb-2">
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-xl font-bold text-gray-900">{product.name}</h1>
          <span className="text-2xl font-bold text-red-500">¥{product.price.toFixed(2)}</span>
        </div>
        <div className="flex space-x-4 text-sm text-gray-500 mb-4">
          <span>规格: {product.specs}</span>
          <span>剩余库存: {product.stock}</span>
        </div>
        <div className="text-sm text-gray-700 leading-relaxed">
          {product.description}
        </div>
      </div>

      <div className="bg-white p-4 mb-2">
        <div className="flex justify-between items-center">
          <span className="text-gray-700 font-medium">购买数量</span>
          <div className="flex items-center space-x-3">
            <button onClick={handleSub} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 disabled:opacity-50" disabled={quantity <= 1}>
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-medium">{quantity}</span>
            <button onClick={handleAdd} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 disabled:opacity-50" disabled={quantity >= product.stock}>
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 p-3 flex items-center z-50">
        <button onClick={() => navigate('/cart')} className="flex flex-col items-center justify-center w-16 text-gray-500 relative">
          <ShoppingCart size={24} />
          <span className="text-[10px] mt-1">购物车</span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-2 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <div className="flex-1 flex space-x-2 ml-2">
          <button onClick={handleAddToCart} className="flex-1 bg-orange-500 text-white py-3 rounded-full font-medium text-sm">
            加入购物车
          </button>
          <button onClick={handleBuyNow} className="flex-1 bg-red-500 text-white py-3 rounded-full font-medium text-sm">
            立即购买
          </button>
        </div>
      </div>
    </div>
  );
}
