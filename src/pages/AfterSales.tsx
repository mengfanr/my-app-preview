import { useNavigate } from 'react-router-dom';
import { ArrowLeft, HeadphonesIcon } from 'lucide-react';

export default function AfterSales() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-100 flex items-center">
        <button onClick={() => navigate(-1)} className="mr-4">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold text-lg">售后记录</h1>
      </div>

      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <HeadphonesIcon size={48} className="mb-4 opacity-50" />
        <p className="text-sm">暂无售后记录</p>
      </div>
    </div>
  );
}
