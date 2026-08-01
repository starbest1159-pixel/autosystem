import React, { useState } from 'react';
import { SecuredIcon, UserIcon, KeyIcon } from 'tdesign-icons-react';

interface LoginProps {
  onLogin: (password: string) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123' || password === 'secret123' || password === 'password') {
      onLogin(password);
    } else {
      setError('รหัสผ่านไม่ถูกต้อง (ลอง admin123, secret123 หรือ password)');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-6 flex flex-col items-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
            <SecuredIcon size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">เข้าสู่ระบบ</h1>
          <p className="text-indigo-200 mt-2 text-sm">Automail Pro Dashboard</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/50 text-rose-400 text-xs p-3 rounded mb-6 text-center">
              {error}
            </div>
          )}
          
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-400">รหัสผ่าน (Password)</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <KeyIcon className="text-slate-500" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-200 text-sm rounded-lg pl-10 pr-4 py-3 w-full focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="กรอกรหัสผ่าน..."
                  required
                />
              </div>
            </div>
            
            <button
              type="submit"
              className="mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm py-3 rounded-lg transition-colors shadow-lg shadow-indigo-900/20"
            >
              เข้าสู่ระบบ (Login)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
