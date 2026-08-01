import React, { useState, useRef, useEffect } from 'react';
import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon, FileIcon
} from 'tdesign-icons-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType } from '../../types';
import Tooltip from '../Tooltip';

interface StartTabProps {
  config: RegisterTaskConfig;
  onChangeConfig: (newConfig: Partial<RegisterTaskConfig>) => void;
  onStartSimulation: () => void;
  isRunning: boolean;
  setActiveTab: (tab: string) => void;
}

export function StartTab({ config, onChangeConfig, onStartSimulation, isRunning, setActiveTab }: StartTabProps) {
  const [step, setStep] = useState(1);

  const handleLaunch = () => {
    onStartSimulation();
    setActiveTab('dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">ตัวช่วยสร้างแผนงานลงทะเบียนใหม่ (Campaign Wizard)</h3>
          <p className="text-[10px] text-slate-500 mt-1">ตั้งค่าทีละขั้นตอนเพื่อสร้างระบบลงทะเบียนอีเมลอัตโนมัติอย่างปลอดภัย</p>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                step === s 
                  ? 'bg-indigo-600 text-white' 
                  : step > s 
                  ? 'bg-emerald-950 border border-emerald-800 text-emerald-400' 
                  : 'bg-slate-950 border border-slate-800 text-slate-500'
              }`}
            >
              {step > s ? <CheckIcon size={12} /> : s}
            </div>
          ))}
        </div>
      </div>

      {/* Step Contents */}
      {step === 1 && (
        <div className="flex flex-col gap-5">
          <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">ขั้นตอนที่ 1: เลือกผู้ให้บริการเป้าหมาย</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(['Gmail (google.com)', 'Yahoo', 'Outlook', 'ProtonMail'] as ServiceType[]).map((service) => (
              <button
                key={service}
                onClick={() => onChangeConfig({ targetService: service })}
                className={`p-4 rounded-lg border text-left flex flex-col gap-2 transition-all ${
                  config.targetService === service
                    ? 'bg-indigo-950/40 border-indigo-500'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="font-semibold text-xs text-slate-200">{service}</span>
                <span className="text-[10px] text-slate-500 leading-normal">
                  {service === 'Gmail (google.com)' 
                    ? 'ยิงคำขอลงทะเบียนโดยการจำลองโครเมียมเฮดเลส หลีกเลี่ยงแคปช่า 99%' 
                    : service === 'Outlook' 
                    ? 'สมัครด้วยโปรโตคอล API ด่วนพิเศษ อัตราความสำเร็จ 95%'
                    : 'สมัครผ่านเซิร์ฟเวอร์พูลความเสถียรสูง คัดกรองไอพีผ่านโหนดคอยน์'}
                </span>
              </button>
            ))}
          </div>
          <div className="flex justify-end mt-4">
            <button
              onClick={() => setStep(2)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded cursor-pointer"
            >
              ขั้นตอนถัดไป
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-5">
          <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">ขั้นตอนที่ 2: ตั้งค่า Proxy และ API แคปช่า</h4>
          <div className="flex flex-col gap-4">
            <div className="p-4 bg-slate-950 rounded border border-slate-800 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-300">หมุนเวียนโหนด Proxy อัตโนมัติ</span>
                <span className="text-[10px] text-slate-500 mt-1">ป้องกันเซิร์ฟเวอร์ปลายทางตรวจสอบหมายเลขไอพีของท่าน</span>
              </div>
              <input
                type="checkbox"
                checked={config.useProxy}
                onChange={(e) => onChangeConfig({ useProxy: e.target.checked })}
                className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"
              />
            </div>

            <div className="p-4 bg-slate-950 rounded border border-slate-800 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-300">เชื่อมโยง API แก้ไขแคปช่า (Captcha Solver)</span>
                <span className="text-[10px] text-slate-500 mt-1">ส่งพารามิเตอร์รหัสยืนยันตัวตนให้อัตโนมัติผ่าน 2Captcha/Anti-Captcha</span>
              </div>
              <input
                type="checkbox"
                checked={config.captchaSolver}
                onChange={(e) => onChangeConfig({ captchaSolver: e.target.checked })}
                className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"
              />
            </div>

            <div className="p-4 bg-slate-950 rounded border border-slate-800 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-300">ยืนยันรหัสโทรศัพท์ (SMS Authentication)</span>
                <span className="text-[10px] text-slate-500 mt-1">กรณีที่ผู้ให้บริการบังคับยืนยันเบอร์ด้วย SMS OTP</span>
              </div>
              <input
                type="checkbox"
                checked={config.smsVerification}
                onChange={(e) => onChangeConfig({ smsVerification: e.target.checked })}
                className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="flex justify-between mt-4">
            <button
              onClick={() => setStep(1)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded cursor-pointer"
            >
              ย้อนกลับ
            </button>
            <button
              onClick={() => setStep(3)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded cursor-pointer"
            >
              ขั้นตอนถัดไป
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-5">
          <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">ขั้นตอนที่ 3: สรุปและปล่อยระบบทำงาน</h4>
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-5 flex flex-col gap-3 font-sans text-xs">
            <div className="flex justify-between border-b border-slate-800/60 pb-2">
              <span className="text-slate-400">ผู้สมัครเป้าหมาย:</span>
              <span className="text-slate-200 font-bold">{config.targetService}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/60 pb-2">
              <span className="text-slate-400">รูปแบบโดเมน:</span>
              <span className="text-slate-200 font-mono font-bold">{config.domain}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/60 pb-2">
              <span className="text-slate-400">รูปแบบชื่อสมัครสุ่ม:</span>
              <span className="text-slate-200 font-bold">{config.nameFormat}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/60 pb-2">
              <span className="text-slate-400">จำนวนที่ต้องการผลิต:</span>
              <span className="text-indigo-400 font-bold font-display">{config.count} รายการ</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/60 pb-2">
              <span className="text-slate-400">ความถี่การส่ง (Speed Rate):</span>
              <span className="text-slate-200 font-bold">{config.speed} req/s</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-slate-400">ระบบคัดกรอง Proxy:</span>
              <span className={`font-bold ${config.useProxy ? 'text-emerald-400' : 'text-slate-500'}`}>
                {config.useProxy ? 'เปิดใช้งาน (Active)' : 'ปิดการใช้งาน'}
              </span>
            </div>
          </div>

          <div className="flex justify-between mt-4">
            <button
              onClick={() => setStep(2)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded cursor-pointer"
            >
              ย้อนกลับ
            </button>
            <button
              onClick={handleLaunch}
              disabled={isRunning}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-5 py-2 rounded cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <PlayIcon size={12} fill="currentColor" /> ส่งแผนงานลงคิวทันที
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// 2. RUNNING TASKS TAB (งานที่กำลังทำ)
// ==========================================
