import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { User, Package, MapPin, HeadphonesIcon, ChevronRight, LogOut, FileText, Clock } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white p-6 pt-12 pb-16 relative">
        <div className="flex items-center">
          <img src={user?.avatar} alt="Avatar" className="w-16 h-16 rounded-full border-2 border-white/50 mr-4" />
          <div>
            <h2 className="text-xl font-bold mb-1">{user?.name}</h2>
            <p className="text-sm text-blue-100">{user?.phone}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 -mt-8 relative z-10 space-y-4">
        {/* Factory Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center">
          <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mr-3 shrink-0">
            <MapPin size={20} />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-medium text-gray-800 mb-1">所属厂区</h3>
            <p className="text-xs text-gray-500 leading-relaxed">{user?.factory}</p>
          </div>
          <span className="text-[10px] text-gray-400 bg-gray-100 px-2 py-1 rounded">不可修改</span>
        </div>

        {/* Orders */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-50 flex justify-between items-center" onClick={() => navigate('/orders')}>
            <h3 className="font-medium text-gray-800">我的订单</h3>
            <div className="flex items-center text-gray-400 text-xs">
              全部订单 <ChevronRight size={16} />
            </div>
          </div>
          <div className="grid grid-cols-4 py-4">
            <div className="flex flex-col items-center" onClick={() => navigate('/orders')}>
              <div className="relative mb-2">
                <Package size={24} className="text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">待支付</span>
            </div>
            <div className="flex flex-col items-center" onClick={() => navigate('/orders')}>
              <div className="relative mb-2">
                <Clock size={24} className="text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">待配送</span>
            </div>
            <div className="flex flex-col items-center" onClick={() => navigate('/orders')}>
              <div className="relative mb-2">
                <FileText size={24} className="text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">已完成</span>
            </div>
            <div className="flex flex-col items-center" onClick={() => navigate('/after-sales')}>
              <div className="relative mb-2">
                <HeadphonesIcon size={24} className="text-gray-600" />
              </div>
              <span className="text-xs text-gray-600">售后记录</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-50 flex items-center justify-between" onClick={() => navigate('/orders')}>
            <div className="flex items-center">
              <Clock size={20} className="text-gray-400 mr-3" />
              <span className="text-sm text-gray-700">订单历史</span>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>
          <div className="p-4 border-b border-gray-50 flex items-center justify-between">
            <div className="flex items-center">
              <MapPin size={20} className="text-gray-400 mr-3" />
              <span className="text-sm text-gray-700">收货地址</span>
            </div>
            <div className="flex items-center">
              <span className="text-xs text-gray-400 mr-2">自动关联厂区</span>
              <ChevronRight size={16} className="text-gray-400" />
            </div>
          </div>
        </div>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="w-full bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-center text-red-500 font-medium text-sm mt-6"
        >
          <LogOut size={18} className="mr-2" />
          退出登录
        </button>
      </div>
    </div>
  );
}
