import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { Search, Bell, MapPin, Flame, Sparkles, Clock, ArrowRight } from 'lucide-react';

export default function Home() {
  const { user, products } = useStore();
  const navigate = useNavigate();
  const [sort, setSort] = useState<'default' | 'price' | 'new' | 'sales'>('default');

  const sortedProducts = [...products].sort((a, b) => {
    if (sort === 'price') return a.price - b.price;
    if (sort === 'new') return a.isNew ? -1 : 1;
    if (sort === 'sales') return b.sales - a.sales;
    return 0;
  });

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <MapPin size={18} />
            <span className="font-medium text-sm truncate max-w-[200px]">{user?.factory}</span>
          </div>
          <Bell size={20} />
        </div>
        <div className="bg-blue-700/50 rounded-lg p-2 flex items-center text-xs">
          <span className="bg-orange-500 text-white px-1.5 py-0.5 rounded text-[10px] mr-2">公告</span>
          <span className="truncate">本厂区配送日：每月15日，截单日：每月12日</span>
        </div>
      </div>

      {/* Carousel */}
      <div className="p-4">
        <div className="bg-white rounded-xl h-36 overflow-hidden relative shadow-sm">
          <img src="https://picsum.photos/seed/banner1/800/300" alt="Banner" className="w-full h-full object-cover" />
          <div className="absolute bottom-2 right-2 flex space-x-1">
            <div className="w-2 h-2 rounded-full bg-white"></div>
            <div className="w-2 h-2 rounded-full bg-white/50"></div>
            <div className="w-2 h-2 rounded-full bg-white/50"></div>
          </div>
        </div>
      </div>

      {/* Quick Access */}
      <div className="grid grid-cols-4 gap-4 px-4 py-2 bg-white mb-2">
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-red-100 text-red-500 flex items-center justify-center mb-1">
            <Flame size={20} />
          </div>
          <span className="text-xs text-gray-700">热销推荐</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center mb-1">
            <Sparkles size={20} />
          </div>
          <span className="text-xs text-gray-700">最近上新</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center mb-1">
            <Clock size={20} />
          </div>
          <span className="text-xs text-gray-700">限时活动</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-10 h-10 rounded-full bg-green-100 text-green-500 flex items-center justify-center mb-1">
            <ArrowRight size={20} />
          </div>
          <span className="text-xs text-gray-700">全部分类</span>
        </div>
      </div>

      {/* Product List */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">商品列表</h2>
          <div className="flex space-x-3 text-sm text-gray-500">
            <button onClick={() => setSort('default')} className={sort === 'default' ? 'text-blue-600 font-medium' : ''}>综合</button>
            <button onClick={() => setSort('sales')} className={sort === 'sales' ? 'text-blue-600 font-medium' : ''}>销量</button>
            <button onClick={() => setSort('price')} className={sort === 'price' ? 'text-blue-600 font-medium' : ''}>价格</button>
            <button onClick={() => setSort('new')} className={sort === 'new' ? 'text-blue-600 font-medium' : ''}>上新</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {sortedProducts.map(product => (
            <div 
              key={product.id} 
              className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-100"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="relative aspect-square">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                {product.isNew && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded">新品</span>
                )}
              </div>
              <div className="p-2">
                <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-1 h-10">{product.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-red-500 font-bold text-sm">¥{product.price.toFixed(2)}</span>
                  <span className="text-xs text-gray-400">仅剩 {product.stock}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
