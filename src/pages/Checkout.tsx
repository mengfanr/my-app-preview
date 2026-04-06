import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { ArrowLeft, MapPin, Calendar, CreditCard } from 'lucide-react';

export default function Checkout() {
  const { cart, user, createOrder } = useStore();
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleSubmit = () => {
    // Mock payment
    setTimeout(() => {
      createOrder(cart, total);
      alert('支付成功！');
      navigate('/orders');
    }, 1000);
  };

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart', { replace: true });
    }
  }, [cart.length, navigate]);

  if (cart.length === 0) {
    return null;
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-100 flex items-center">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">确认订单</h1>
      </div>

      <div className="p-4 space-y-3">
        {/* Address */}
        <div className="bg-white rounded-xl p-4 flex items-start shadow-sm border border-gray-100">
          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 shrink-0">
            <MapPin size={16} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-800 mb-1">收货地址</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{user?.factory}</p>
            <p className="text-[10px] text-orange-500 mt-2 bg-orange-50 inline-block px-2 py-1 rounded">自动带出厂区地址，不可修改</p>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-white rounded-xl p-4 flex items-start shadow-sm border border-gray-100">
          <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3 shrink-0">
            <Calendar size={16} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-800 mb-1">配送信息</h3>
            <div className="text-xs text-gray-600 space-y-1">
              <p>预计配送日：每月15日</p>
              <p className="text-red-500">截单修改截止日：每月12日</p>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-800 mb-3 border-b border-gray-100 pb-2">商品明细</h3>
          <div className="space-y-3">
            {cart.map(item => (
              <div key={item.product.id} className="flex items-center">
                <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded object-cover mr-3" />
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-800 line-clamp-1">{item.product.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{item.product.specs}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-red-500 font-bold text-sm">¥{item.product.price.toFixed(2)}</span>
                    <span className="text-xs text-gray-500">x{item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100">
          <div className="flex items-center">
            <CreditCard size={20} className="text-green-500 mr-2" />
            <span className="text-sm font-medium text-gray-800">支付方式</span>
          </div>
          <span className="text-sm text-gray-500">微信支付</span>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 p-3 flex items-center justify-between z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col">
          <span className="text-xs text-gray-500">实付款:</span>
          <span className="text-xl font-bold text-red-500">¥{total.toFixed(2)}</span>
        </div>
        <button 
          onClick={handleSubmit}
          className="bg-green-500 text-white px-8 py-3 rounded-full font-medium text-sm shadow-md flex items-center"
        >
          <CreditCard size={16} className="mr-2" />
          微信支付
        </button>
      </div>
    </div>
  );
}
