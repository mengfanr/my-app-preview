import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { Trash2, Minus, Plus } from 'lucide-react';

export default function Cart() {
  const { cart, updateCartQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleCheckout = () => {
    // Check stock
    const outOfStock = cart.find(item => item.quantity > item.product.stock);
    if (outOfStock) {
      alert(`商品 ${outOfStock.product.name} 库存不足`);
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 pb-20">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-gray-400">
          <Trash2 size={40} />
        </div>
        <p className="text-gray-500 mb-6">购物车还是空的</p>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-blue-600 text-white rounded-full text-sm font-medium">
          去逛逛
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-100 flex justify-between items-center">
        <h1 className="font-bold text-lg">购物车 ({cart.length})</h1>
      </div>

      <div className="p-4 space-y-3">
        {cart.map(item => (
          <div key={item.product.id} className="bg-white rounded-xl p-3 flex shadow-sm border border-gray-100 relative">
            <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-lg object-cover mr-3" />
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 pr-6">{item.product.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{item.product.specs}</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-red-500 font-bold text-sm">¥{item.product.price.toFixed(2)}</span>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => updateCartQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                    className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-gray-600 disabled:opacity-50"
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                  <button 
                    onClick={() => updateCartQuantity(item.product.id, Math.min(item.product.stock, item.quantity + 1))}
                    className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-gray-600 disabled:opacity-50"
                    disabled={item.quantity >= item.product.stock}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            </div>
            <button 
              onClick={() => removeFromCart(item.product.id)}
              className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="fixed bottom-16 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 p-3 flex items-center justify-between z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">合计:</span>
          <span className="text-lg font-bold text-red-500">¥{total.toFixed(2)}</span>
        </div>
        <button 
          onClick={handleCheckout}
          className="bg-red-500 text-white px-8 py-3 rounded-full font-medium text-sm shadow-md"
        >
          去结算 ({cart.reduce((a, b) => a + b.quantity, 0)})
        </button>
      </div>
    </div>
  );
}
