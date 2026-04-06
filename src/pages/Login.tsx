import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';
import { MessageSquare } from 'lucide-react';

export default function Login() {
  const [phone, setPhone] = useState('13800138000');
  const { login, user } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  if (user) {
    return null;
  }

  const handleLogin = () => {
    login(phone);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-6">
      <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-8">
        <MessageSquare size={40} className="text-white" />
      </div>
      <h1 className="text-2xl font-bold mb-2">B公司供应商配送系统</h1>
      <p className="text-gray-500 mb-8 text-center text-sm">
        欢迎使用员工内购系统<br/>请授权微信登录并绑定手机号
      </p>
      
      <div className="w-full max-w-xs space-y-4">
        <input 
          type="tel" 
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="请输入手机号"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button 
          onClick={handleLogin}
          className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
        >
          微信授权登录
        </button>
      </div>
      
      <p className="mt-8 text-xs text-gray-400 text-center">
        测试账号: 13800138000
      </p>
    </div>
  );
}
