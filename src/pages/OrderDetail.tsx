import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { ArrowLeft, Package, MapPin, Clock } from 'lucide-react';
import { format } from 'date-fns';

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, user } = useStore();
  const order = orders.find(o => o.id === id);

  if (!order) return <div>订单不存在</div>;

  const getStatusText = (status: string, isMerged: boolean) => {
    switch (status) {
      case 'pending_payment': return '待支付';
      case 'pending_delivery': return isMerged ? '待配送(已合并)' : '待配送';
      case 'completed': return '已完成';
      case 'refunded': return '已退款';
      default: return '未知状态';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-100 flex items-center">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">订单详情</h1>
      </div>

      <div className="bg-blue-600 text-white p-6">
        <h2 className="text-xl font-bold mb-1">{getStatusText(order.status, order.isMerged)}</h2>
        <p className="text-sm text-blue-100">
          {order.status === 'pending_delivery' && order.isMerged 
            ? '本月订单已合并，将于本月15日统一配送' 
            : '感谢您的购买'}
        </p>
      </div>

      <div className="p-4 space-y-3 -mt-4 relative z-10">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-start">
          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 shrink-0">
            <MapPin size={16} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-800 mb-1">{user?.name} {user?.phone}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{user?.factory}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center mb-3 pb-3 border-b border-gray-50">
            <Package size={16} className="text-gray-400 mr-2" />
            <span className="text-sm font-medium text-gray-800">商品明细</span>
          </div>
          
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center">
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

          <div className="mt-4 pt-3 border-t border-gray-50 flex justify-between items-center">
            <span className="text-sm text-gray-600">实付款</span>
            <span className="text-lg font-bold text-red-500">¥{order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">订单编号</span>
            <span className="text-gray-800">{order.id}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-gray-500">下单时间</span>
            <span className="text-gray-800">{format(new Date(order.createdAt), 'yyyy-MM-dd HH:mm:ss')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
