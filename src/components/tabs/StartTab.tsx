import React, { useState } from 'react';
import { 
  PlayIcon, 
  ActivityIcon, 
  SecuredIcon, 
  CheckIcon, 
  SettingIcon, 
  LightbulbIcon
} from 'tdesign-icons-react';
import { RegisterTaskConfig, ServiceType } from '../../types';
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
  const [isAiConfiguring, setIsAiConfiguring] = useState(false);
  const [aiReasoning, setAiReasoning] = useState<string | null>(null);

  const handleLaunch = () => {
    onStartSimulation();
    setActiveTab('dashboard');
  };

  const handleAiSmartConfig = async () => {
    setIsAiConfiguring(true);
    setAiReasoning(null);
    try {
      const res = await fetch('/api/gemini/smart-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceName: config.targetService,
          proxyType: config.useProxy ? 'Rotating Residential Proxy' : 'Direct IP',
          targetSpeed: `${config.speed} req/s`
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to get smart config');

      onChangeConfig({
        count: data.threads ? data.threads * 2 : config.count,
        speed: data.threads ? Math.min(data.threads, 10) : config.speed,
        useProxy: true,
        captchaSolver: true,
        smsVerification: true
      });

      setAiReasoning(data.reasoning || 'AI กำลังคำนวณพารามิเตอร์ที่เหมาะสมที่สุดสำหรับบริการนี้');
    } catch (err: any) {
      console.error(err);
    } finally {
      setIsAiConfiguring(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200 shadow-sm space-y-6">
      {/* Header with AI Auto Config Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-800 pb-4 gap-3">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100 flex items-center gap-2">
            <SettingIcon className="text-indigo-400" size={16} /> ตัวช่วยสร้างแผนงานลงทะเบียนใหม่ (Campaign Wizard)
          </h3>
          <p className="text-[11px] text-slate-400 mt-1">กำหนดเป้าหมาย พารามิเตอร์เครือข่าย และจำนวนการผลิตบัญชี</p>
        </div>

        <Tooltip content="ให้ Gemini AI ช่วยวิเคราะห์พารามิเตอร์ที่ปลอดภัยที่สุดสำหรับเป้าหมายนี้">
          <button
            onClick={handleAiSmartConfig}
            disabled={isAiConfiguring}
            className="bg-indigo-900/60 hover:bg-indigo-800/80 border border-indigo-700/80 text-indigo-200 text-xs font-semibold px-3.5 py-2 rounded-lg transition-all cursor-pointer shadow-sm flex items-center gap-2 shrink-0 disabled:opacity-50"
          >
            {isAiConfiguring ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-indigo-300 border-t-white rounded-full animate-spin" />
                <span>AI กำลังวิเคราะห์...</span>
              </>
            ) : (
              <>
                <LightbulbIcon className="text-indigo-400" size={15} />
                <span>✨ ให้ AI แนะนำคอนฟิก</span>
              </>
            )}
          </button>
        </Tooltip>
      </div>

      {/* AI Recommendation Banner */}
      {aiReasoning && (
        <div className="p-3 bg-indigo-950/50 border border-indigo-800/70 rounded-lg text-indigo-200 text-xs flex items-start gap-2.5">
          <LightbulbIcon className="text-indigo-400 shrink-0 mt-0.5" size={16} />
          <div>
            <span className="font-bold text-indigo-300 block mb-0.5">คำแนะนำการตั้งค่าโดย Gemini AI:</span>
            <span className="text-[11px] leading-relaxed text-indigo-200/90">{aiReasoning}</span>
          </div>
        </div>
      )}

      {/* Wizard Steps Navigation */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs border-b border-slate-800/80 pb-4">
        <div className={`p-2.5 rounded-lg border transition-all ${step === 1 ? 'bg-indigo-950 border-indigo-600 text-indigo-300 font-bold' : 'bg-slate-950/40 border-slate-800 text-slate-500'}`}>
          1. เลือกบริการเป้าหมาย
        </div>
        <div className={`p-2.5 rounded-lg border transition-all ${step === 2 ? 'bg-indigo-950 border-indigo-600 text-indigo-300 font-bold' : 'bg-slate-950/40 border-slate-800 text-slate-500'}`}>
          2. ตั้งค่า Proxy & Captcha
        </div>
        <div className={`p-2.5 rounded-lg border transition-all ${step === 3 ? 'bg-indigo-950 border-indigo-600 text-indigo-300 font-bold' : 'bg-slate-950/40 border-slate-800 text-slate-500'}`}>
          3. ยืนยันและปล่อยระบบ
        </div>
      </div>

      {step === 1 && (
        <div className="flex flex-col gap-5">
          <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">ขั้นตอนที่ 1: เลือกผู้ให้บริการเป้าหมาย (Target Provider)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Gmail (google.com)',
              'Outlook',
              'Yahoo',
              'ProtonMail'
            ].map((service) => (
              <button
                key={service}
                onClick={() => onChangeConfig({ targetService: service as ServiceType })}
                className={`p-4 rounded-xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                  config.targetService === service
                    ? 'bg-indigo-950/80 border-indigo-500'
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
            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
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

            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-300">เชื่อมโยง API แก้ไขแคปช่า (Captcha Solver / Gemini Vision)</span>
                <span className="text-[10px] text-slate-500 mt-1">ส่งพารามิเตอร์รหัสยืนยันตัวตนให้อัตโนมัติผ่าน 2Captcha/Anti-Captcha/Gemini Vision</span>
              </div>
              <input
                type="checkbox"
                checked={config.captchaSolver}
                onChange={(e) => onChangeConfig({ captchaSolver: e.target.checked })}
                className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"
              />
            </div>

            <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-between">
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
