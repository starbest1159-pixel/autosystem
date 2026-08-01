import React, { useState, useEffect } from 'react';
import { ErrorCircleIcon, CloseIcon } from 'tdesign-icons-react';

interface ScamWarningModalProps {
  onClose: () => void;
}

export default function ScamWarningModal({ onClose }: ScamWarningModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show slightly after load for a nice pop-in effect
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for transition before unmounting
  };

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      <div 
        className={`relative w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden transition-all duration-300 transform ${isVisible ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'}`}
      >
        <div className="bg-red-50 p-6 flex flex-col items-center text-center border-b border-red-100">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600 shadow-inner">
            <ErrorCircleIcon size={32} />
          </div>
          <h2 className="text-xl font-bold text-red-700 font-display mb-2">แจ้งเตือนภัยมิจฉาชีพ!</h2>
          <p className="text-red-600 text-sm font-medium">โปรดระวังบุคคลแอบอ้างหรือหลอกลวง</p>
        </div>
        
        <div className="p-6">
          <ul className="space-y-3 text-sm text-slate-600 mb-6">
            <li className="flex gap-2">
              <div className="min-w-1.5 h-1.5 mt-1.5 rounded-full bg-red-500" />
              <span>แอปพลิเคชันนี้ <strong>ไม่มีนโยบาย</strong> เรียกเก็บเงินนอกระบบ หรือขอรหัสผ่าน/OTP ใดๆ ทั้งสิ้น</span>
            </li>
            <li className="flex gap-2">
              <div className="min-w-1.5 h-1.5 mt-1.5 rounded-full bg-red-500" />
              <span>ระวังผู้ที่แอบอ้างเป็นทีมงาน หรือตัวแทนจำหน่าย เพื่อหลอกให้โอนเงิน</span>
            </li>
            <li className="flex gap-2">
              <div className="min-w-1.5 h-1.5 mt-1.5 rounded-full bg-red-500" />
              <span>โปรดตรวจสอบแหล่งที่มาของการดาวน์โหลดและการชำระเงินทุกครั้ง</span>
            </li>
            <li className="flex gap-2">
              <div className="min-w-1.5 h-1.5 mt-1.5 rounded-full bg-red-500" />
              <span className="text-red-600 font-medium">
                ติดต่อเจ้าของระบบตัวจริงได้ที่นี่ <strong>เท่านั้น</strong>:<br/>
                <a href="https://line.me/R/ti/p/@255yxtaf" target="_blank" rel="noreferrer" className="text-blue-600 font-bold hover:underline inline-block mt-1">
                  https://line.me/R/ti/p/@255yxtaf
                </a>
              </span>
            </li>
          </ul>
          
          <button
            onClick={handleClose}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            รับทราบและเข้าใจแล้ว
          </button>
        </div>
        
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-red-400 hover:text-red-700 p-1 rounded-full hover:bg-red-100 transition-colors"
        >
          <CloseIcon size={20} />
        </button>
      </div>
    </div>
  );
}
