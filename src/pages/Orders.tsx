import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore, OrderStatus } from '../store';
import { Package, Clock, CheckCircle, RotateCcw, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';

export default function Orders() {
  const { orders, updateOrderStatus } = useStore();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');

  const filteredOrders = orders.filter(o => filter === 'all' || o.status === filter);

  const getStatusText = (status: OrderStatus, isMerged: boolean) => {
    switch (status) {
      case 'pending_payment': return '待支付';
      case 'pending_delivery': return isMerged ? '待配送(已合并)' : '待配送';
      case 'completed': return '已完成';
      case 'refunded': return '已退款';
      default: return '未知状态';
    }
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending_payment': return 'text-orange-500';
      case 'pending_delivery': return 'text-blue-500';
      case 'completed': return 'text-green-500';
      case 'refunded': return 'text-gray-500';
      default: return 'text-gray-500';
    }
  };

  const handleCancel = (id: string) => {
    if (confirm('确定要取消订单吗？')) {
      updateOrderStatus(id, 'refunded');
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white sticky top-0 z-10 border-b border-gray-100">
        <h1 className="font-bold text-lg p-4 text-center">我的订单</h1>
        <div className="flex overflow-x-auto hide-scrollbar border-t border-gray-100">
          <button onClick={() => setFilter('all')} className={`px-4 py-3 text-sm whitespace-nowrap ${filter === 'all' ? 'text-blue-600 font-medium border-b-2 border-blue-600' : 'text-gray-500'}`}>全部</button>
          <button onClick={() => setFilter('pending_payment')} className={`px-4 py-3 text-sm whitespace-nowrap ${filter === 'pending_payment' ? 'text-blue-600 font-medium border-b-2 border-blue-600' : 'text-gray-500'}`}>待支付</button>
          <button onClick={() => setFilter('pending_delivery')} className={`px-4 py-3 text-sm whitespace-nowrap ${filter === 'pending_delivery' ? 'text-blue-600 font-medium border-b-2 border-blue-600' : 'text-gray-500'}`}>待配送</button>
          <button onClick={() => setFilter('completed')} className={`px-4 py-3 text-sm whitespace-nowrap ${filter === 'completed' ? 'text-blue-600 font-medium border-b-2 border-blue-600' : 'text-gray-500'}`}>已完成</button>
          <button onClick={() => setFilter('refunded')} className={`px-4 py-3 text-sm whitespace-nowrap ${filter === 'refunded' ? 'text-blue-600 font-medium border-b-2 border-blue-600' : 'text-gray-500'}`}>已退款</button>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Package size={48} className="mb-4 opacity-50" />
            <p className="text-sm">暂无订单</p>
          </div>
        ) : (
          filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-50">
                <span className="text-xs text-gray-500">订单号: {order.id}</span>
                <span className={`text-sm font-medium ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status, order.isMerged)}
                </span>
              </div>
              
              <div className="space-y-3 mb-3" onClick={() => navigate(`/order/${order.id}`)}>
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded object-cover mr-3" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-800 line-clamp-1">{item.product.name}</h4>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-gray-500">{item.product.specs}</span>
                        <span className="text-xs text-gray-500">x{item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {order.status === 'pending_delivery' && order.isMerged && (
                <div className="bg-blue-50 text-blue-600 text-xs p-2 rounded mb-3 flex items-start">
                  <Clock size={14} className="mr-1 shrink-0 mt-0.5" />
                  <span>本月订单已合并，将于本月15日统一配送。本合并单总商品数: {order.items.reduce((a, b) => a + b.quantity, 0)}件</span>
                </div>
              )}

              <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                <span className="text-xs text-gray-500">{format(new Date(order.createdAt), 'yyyy-MM-dd HH:mm')}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500">实付:</span>
                  <span className="text-sm font-bold text-gray-900">¥{order.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end mt-3 space-x-2">
                {order.status === 'pending_payment' && (
                  <>
                    <button onClick={() => handleCancel(order.id)} className="px-4 py-1.5 border border-gray-300 rounded-full text-xs text-gray-600">取消订单</button>
                    <button onClick={() => updateOrderStatus(order.id, 'pending_delivery')} className="px-4 py-1.5 bg-red-500 text-white rounded-full text-xs">去支付</button>
                  </>
                )}
                {order.status === 'pending_delivery' && !order.isMerged && (
                  <>
                    <button onClick={() => handleCancel(order.id)} className="px-4 py-1.5 border border-gray-300 rounded-full text-xs text-gray-600">申请退款</button>
                    <button className="px-4 py-1.5 border border-blue-600 text-blue-600 rounded-full text-xs">修改订单</button>
                  </>
                )}
                {order.status === 'completed' && (
                  <button onClick={() => navigate(`/after-sales/apply/${order.id}`)} className="px-4 py-1.5 border border-gray-300 rounded-full text-xs text-gray-600">申请售后</button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
