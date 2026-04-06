import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { ArrowLeft, Upload, Camera } from 'lucide-react';

export default function ApplyAfterSales() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders } = useStore();
  const order = orders.find(o => o.id === id);
  const [reason, setReason] = useState('少货');
  const [desc, setDesc] = useState('');

  if (!order) return <div>订单不存在</div>;

  const handleSubmit = () => {
    alert('售后申请已提交');
    navigate('/after-sales');
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-100 flex items-center">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">申请售后</h1>
      </div>

      <div className="p-4 space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-800 mb-3">售后商品</h3>
          <div className="space-y-3">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center">
                <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded object-cover mr-3" />
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-800 line-clamp-1">{item.product.name}</h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500">x{item.quantity}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-800 mb-3">售后原因</h3>
          <div className="flex space-x-3 mb-4">
            {['少货', '错货', '损坏'].map(r => (
              <button 
                key={r}
                onClick={() => setReason(r)}
                className={`px-4 py-2 rounded-full text-xs border ${reason === r ? 'border-blue-600 text-blue-600 bg-blue-50' : 'border-gray-300 text-gray-600'}`}
              >
                {r}
              </button>
            ))}
          </div>

          <h3 className="text-sm font-medium text-gray-800 mb-3">问题描述</h3>
          <textarea 
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="请详细描述您遇到的问题..."
            className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            rows={4}
          />

          <h3 className="text-sm font-medium text-gray-800 mb-3">上传凭证 (照片/视频)</h3>
          <div className="flex space-x-3">
            <div className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-50">
              <Camera size={24} className="mb-1" />
              <span className="text-[10px]">拍照/相册</span>
            </div>
          </div>
        </div>

        <button 
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white py-3 rounded-full font-medium shadow-md mt-6"
        >
          提交申请
        </button>
      </div>
    </div>
  );
}
