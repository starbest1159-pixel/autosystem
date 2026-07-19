import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, PlayIcon, HelpCircleIcon } from 'tdesign-icons-react';
import { TourStep } from '../types';

interface OnboardingTourProps {
  onComplete: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 1,
    target: 'body',
    title: 'ยินดีต้อนรับสู่ AutoMail Pro',
    description: 'ระบบลงทะเบียนและจัดการบัญชีอีเมลแบบอัตโนมัติ ในเวอร์ชันต้นแบบโมเดลนี้ ระบบรองรับบัญชีผู้ใช้งานหลายรายแยกฐานข้อมูลอย่างเด็ดขาดเพื่อความเป็นส่วนตัวสูงสุด',
    position: 'center'
  },
  {
    id: 2,
    target: '#sidebar-nav',
    title: 'แถบนำทางและเครื่องมือหลัก',
    description: 'สลับหน้าเพื่อใช้งาน แดชบอร์ด, ตัวตั้งค่าแผนงานอัตโนมัติ, ระบบจัดการ Proxy, ตัวถอดรหัส Captcha, ตารางฐานข้อมูลอีเมล และเมนูโปรไฟล์ผู้ใช้',
    position: 'right'
  },
  {
    id: 3,
    target: '#user-profile-header',
    title: 'ระบบแยกโปรไฟล์และฐานข้อมูลผู้ใช้',
    description: 'เมื่อสลับโปรไฟล์ที่ปุ่มด้านขวาบน ระบบจะแยกสถิติตัวเลข รายชื่ออีเมลที่สมัคร รายการ Proxy และบันทึก Log ของแต่ละคนอย่างสมบูรณ์แบบ',
    position: 'bottom'
  },
  {
    id: 4,
    target: '#registration-control-card',
    title: 'แผงควบคุมการสมัครอีเมลอัตโนมัติ',
    description: 'เลือกบริการเป้าหมาย (เช่น Gmail, Outlook) ตั้งรูปแบบชื่ออีเมลสุ่ม กำหนดจำนวนที่ต้องการ และเลื่อนปรับความเร็วการทำงาน (req/s) ได้ตามสเปก',
    position: 'right'
  },
  {
    id: 5,
    target: '#advanced-options-card',
    title: 'ตัวเลือกขั้นสูง (Advanced Options)',
    description: 'เปิดระบบสลับ Proxy อัตโนมัติ, ใช้ API แก้ไข Captcha, เปิดรับรหัส OTP ผ่านเบอร์จำลอง (SMS Virtual API) และจัดหมวดหมู่บันทึกรหัสผ่าน',
    position: 'left'
  },
  {
    id: 6,
    target: '#stats-section-container',
    title: 'การวิเคราะห์และแผนภูมิความก้าวหน้า',
    description: 'แสดงข้อมูลอัปเดตแบบเรียลไทม์: จำนวนสมัครทั้งหมด, อัตราสำเร็จเฉลี่ย, และแถบแสดงระดับความคืบหน้า (Progress Bar) พร้อมสถิติจริงของแผนงานปัจจุบัน',
    position: 'bottom'
  },
  {
    id: 7,
    target: '#recent-registrations-table',
    title: 'ตารางบันทึกการสมัครอีเมลล่าสุด',
    description: 'เมื่อกดปุ่ม เริ่ม ตารางนี้จะดึงข้อมูลที่สมัครเสร็จสิ้นมาอัปเดตทันทีแบบเรียลไทม์ พร้อมตัวกรองค้นหา คัดกรองสถานะ และเมนูลบข้อมูล',
    position: 'left'
  },
  {
    id: 8,
    target: '#system-log-terminal',
    title: 'ระบบบันทึกเหตุการณ์ (System Logs)',
    description: 'ติดตามกระบวนการเบื้องหลังอย่างละเอียด ตั้งแต่ขั้นตอนสลับ IP, ป้อนชื่อ, แก้ Captcha ไปจนถึงผลสรุปการลงทะเบียน',
    position: 'top'
  },
  {
    id: 9,
    target: '#production-db-warning-banner',
    title: 'ข้อมูลความปลอดภัยและการขึ้นระบบจริง (Production)',
    description: 'คำเตือน: ในขั้นตอนโมเดลนี้ข้อมูลจะจำลองบนเว็บบราวเซอร์แยกบัญชี แต่เมื่อเปิดใช้จริงระบบต้องการเซิร์ฟเวอร์หลังบ้านที่มีฐานข้อมูลแยกกันในแต่ละลูกค้า เพื่อความถูกต้องและปลอดภัยสูงสุด',
    position: 'top'
  }
];

export default function OnboardingTour({ onComplete, activeTab, setActiveTab }: OnboardingTourProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const currentStepData = TOUR_STEPS[currentStep];

  // Helper to find dimensions of highlighted elements
  const updateHighlightedCoords = () => {
    if (!currentStepData) return;
    
    if (currentStepData.target === 'body') {
      setCoords({
        top: window.innerHeight / 2 - 100,
        left: window.innerWidth / 2 - 200,
        width: 400,
        height: 200,
      });
      return;
    }

    // Switch tabs automatically if needed for specific step
    if (currentStepData.target === '#registration-control-card' || 
        currentStepData.target === '#advanced-options-card' ||
        currentStepData.target === '#recent-registrations-table' ||
        currentStepData.target === '#system-log-terminal') {
      if (activeTab !== 'dashboard') {
        setActiveTab('dashboard');
        // Give time for UI to render
        setTimeout(updateHighlightedCoords, 150);
        return;
      }
    }

    const element = document.querySelector(currentStepData.target);
    if (element) {
      const rect = element.getBoundingClientRect();
      setCoords({
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
        height: rect.height,
      });
    } else {
      // Fallback if element not found: center
      setCoords({
        top: window.innerHeight / 2 - 100,
        left: window.innerWidth / 2 - 200,
        width: 400,
        height: 200,
      });
    }
  };

  useEffect(() => {
    updateHighlightedCoords();
    window.addEventListener('resize', updateHighlightedCoords);
    return () => {
      window.removeEventListener('resize', updateHighlightedCoords);
    };
  }, [currentStep, activeTab]);

  const handleNext = () => {
    if (currentStep < TOUR_STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (!coords || !currentStepData) return null;

  // Calculate coordinates for tooltip position based on the highlighted target bounds
  let tooltipStyle: React.CSSProperties = {
    position: 'absolute',
    zIndex: 9999,
  };

  if (currentStepData.position === 'center') {
    tooltipStyle = {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 9999,
    };
  } else if (currentStepData.position === 'bottom') {
    tooltipStyle = {
      top: coords.top + coords.height + 16,
      left: Math.max(16, Math.min(window.innerWidth - 396, coords.left + coords.width / 2 - 190)),
    };
  } else if (currentStepData.position === 'top') {
    tooltipStyle = {
      top: Math.max(16, coords.top - 210), // Estimate height
      left: Math.max(16, Math.min(window.innerWidth - 396, coords.left + coords.width / 2 - 190)),
    };
  } else if (currentStepData.position === 'left') {
    tooltipStyle = {
      top: coords.top,
      left: Math.max(16, coords.left - 396),
    };
  } else if (currentStepData.position === 'right') {
    tooltipStyle = {
      top: coords.top,
      left: Math.min(window.innerWidth - 396, coords.left + coords.width + 16),
    };
  }

  return (
    <div className="absolute inset-0 z-[9990] overflow-hidden pointer-events-none">
      {/* Dimmed backdrop with cut-out hole */}
      <div 
        className="fixed inset-0 bg-slate-950/75 transition-opacity duration-300 pointer-events-auto"
        onClick={onComplete}
        style={{
          clipPath: currentStepData.target === 'body' 
            ? 'none' 
            : `polygon(
                0% 0%, 
                0% 100%, 
                ${coords.left}px 100%, 
                ${coords.left}px ${coords.top}px, 
                ${coords.left + coords.width}px ${coords.top}px, 
                ${coords.left + coords.width}px ${coords.top + coords.height}px, 
                ${coords.left}px ${coords.top + coords.height}px, 
                ${coords.left}px 100%, 
                100% 100%, 
                100% 0%
              )`
        }}
      />

      {/* Subtle border outline for the highlighted element */}
      {currentStepData.target !== 'body' && (
        <div 
          className="absolute border-2 border-indigo-500 rounded-lg pointer-events-none transition-all duration-300"
          style={{
            top: coords.top - 4,
            left: coords.left - 4,
            width: coords.width + 8,
            height: coords.height + 8,
            boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.4)'
          }}
        />
      )}

      {/* Floating Card */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        style={tooltipStyle}
        className="w-[380px] bg-slate-900 border border-slate-700 text-slate-100 p-5 rounded-lg shadow-2xl pointer-events-auto flex flex-col gap-4"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-950 border border-indigo-700 flex items-center justify-center text-indigo-400 font-bold text-xs">
              {currentStepData.id}
            </div>
            <h4 className="font-semibold text-sm text-slate-100 font-display">
              {currentStepData.title}
            </h4>
          </div>
          <button 
            onClick={onComplete}
            className="text-slate-400 hover:text-slate-200 transition-colors p-1 rounded hover:bg-slate-800"
            title="ปิดระบบนำทาง"
          >
            <CloseIcon size={16} />
          </button>
        </div>

        <p className="text-slate-300 text-xs leading-relaxed">
          {currentStepData.description}
        </p>

        {/* Progress bar in Card */}
        <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-500 h-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / TOUR_STEPS.length) * 100}%` }}
          />
        </div>

        <div className="flex items-center justify-between mt-1 pt-1 border-t border-slate-800 text-xs">
          <button
            onClick={onComplete}
            className="text-slate-400 hover:text-slate-200 transition-colors font-medium"
          >
            ข้ามขั้นตอน
          </button>

          <div className="flex items-center gap-2">
            {currentStep > 0 && (
              <button
                onClick={handleBack}
                className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded text-slate-200 transition-all font-medium"
              >
                <ChevronLeftIcon size={14} /> Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded transition-all font-semibold"
            >
              {currentStep === TOUR_STEPS.length - 1 ? 'เสร็จสิ้น' : 'ถัดไป'} <ChevronRightIcon size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
