import React, { useState } from 'react';
import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon, FileIcon
} from 'tdesign-icons-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType } from '../types';
import Tooltip from './Tooltip';

// ==========================================
// 1. START TAB (เริ่มงาน)
// ==========================================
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
interface RunningTasksTabProps {
  isRunning: boolean;
  onStopSimulation: () => void;
  onStartSimulation: () => void;
  simulationProgress: number;
  simulationSuccessCount: number;
  simulationFailCount: number;
  simulationTotalCount: number;
  config: RegisterTaskConfig;
}

export function RunningTasksTab({
  isRunning,
  onStopSimulation,
  onStartSimulation,
  simulationProgress,
  simulationSuccessCount,
  simulationFailCount,
  simulationTotalCount,
  config,
}: RunningTasksTabProps) {
  return (
    <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200">
      <div className="border-b border-slate-800 pb-4 mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">สถานะแคมเปญอัตโนมัติ (Active Pipelines)</h3>
          <p className="text-[10px] text-slate-500 mt-1">ตรวจสอบและควบคุมการทำงานของทาสก์ลงทะเบียนที่ถูกส่งลงระบบ</p>
        </div>
        <div className="flex items-center gap-2">
          {isRunning ? (
            <span className="text-[10px] bg-emerald-950 border border-emerald-800 text-emerald-400 font-bold px-2 py-1 rounded animate-pulse">
              RUNNING
            </span>
          ) : (
            <span className="text-[10px] bg-slate-800 border border-slate-700 text-slate-400 font-bold px-2 py-1 rounded">
              IDLE
            </span>
          )}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold">
            <tr>
              <th className="p-3">แผนงาน ID</th>
              <th className="p-3">บริการ</th>
              <th className="p-3">ความคืบหน้า</th>
              <th className="p-3 text-center">ความเร็ว</th>
              <th className="p-3 text-center">สถานะ</th>
              <th className="p-3 text-right">การจัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            <tr>
              <td className="p-3 font-mono text-indigo-400 font-bold">#AP-9921</td>
              <td className="p-3">
                <span className="font-semibold text-slate-200">{config.targetService}</span>
                <p className="text-[10px] text-slate-500">{config.domain}</p>
              </td>
              <td className="p-3 w-64">
                <div className="flex items-center justify-between mb-1 text-[10px] text-slate-400">
                  <span>{isRunning ? `${simulationSuccessCount + simulationFailCount} / ${simulationTotalCount}` : 'เสร็จสิ้น'}</span>
                  <span>{isRunning ? `${simulationProgress}%` : '100%'}</span>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-300"
                    style={{ width: isRunning ? `${simulationProgress}%` : '100%' }}
                  />
                </div>
              </td>
              <td className="p-3 text-center font-mono font-semibold text-slate-300">{config.speed} req/s</td>
              <td className="p-3 text-center">
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                  isRunning 
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}>
                  {isRunning ? 'กำลังทำงาน' : 'เสร็จสมบูรณ์'}
                </span>
              </td>
              <td className="p-3 text-right">
                {isRunning ? (
                  <button
                    onClick={onStopSimulation}
                    className="bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 text-[10px] font-bold px-2.5 py-1.5 rounded transition-all cursor-pointer"
                  >
                    หยุดทำงาน
                  </button>
                ) : (
                  <button
                    onClick={onStartSimulation}
                    className="bg-indigo-650 hover:bg-indigo-600 text-white text-[10px] font-bold px-2.5 py-1.5 rounded transition-all cursor-pointer"
                  >
                    เริ่มทำงาน
                  </button>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// 3. SETTINGS TAB (การตั้งค่าทั่วไป / API Keys / Proxy / Captcha)
// ==========================================
interface SettingsTabProps {
  subType: 'config' | 'apikeys' | 'proxy' | 'captcha';
  config: RegisterTaskConfig;
  onChangeConfig: (newConfig: Partial<RegisterTaskConfig>) => void;
  onLoadProxy: (text: string) => void;
}

export function SettingsTab({ subType, config, onChangeConfig, onLoadProxy }: SettingsTabProps) {
  const [captchaKey, setCaptchaKey] = useState('2c_982b6c167d4b9c9b1f93');
  const [smsKey, setSmsKey] = useState('sms_api_f9328cd210');
  const [proxyInput, setProxyInput] = useState(config.proxyText);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    onLoadProxy(proxyInput);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200">
      
      {/* SubType 1: Config */}
      {subType === 'config' && (
        <div className="flex flex-col gap-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">การตั้งค่าพารามิเตอร์อัตโนมัติ</h3>
            <p className="text-[10px] text-slate-500 mt-1">กำหนดสเปกและประสิทธิภาพของหุ่นยนต์ลงทะเบียนบัญชี</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold">ชื่อบราวเซอร์ที่จำลอง (User-Agent Pattern)</label>
              <select className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500">
                <option>Chrome (Windows 11) - หมุนเวียนคุกกี้</option>
                <option>Firefox (Linux Ubuntu) - นามแฝงไร้ตัวตน</option>
                <option>Safari (Mac OS Ventura) - สถิติเสมือน</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold">เวลาตอบสนองจำกัด (Request Timeout)</label>
              <select className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500">
                <option>10 วินาที (แนะนำสำหรับ Proxy หมุนเวียน)</option>
                <option>30 วินาที (กรณีเบอร์โทรยืนยันล่าช้า)</option>
                <option>5 วินาที (โหมดด่วนพิเศษ)</option>
              </select>
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded border border-slate-800 mt-2">
            <span className="text-xs font-semibold text-slate-300 block">การเชื่อมต่อและสถาปัตยกรรมระดับ Production</span>
            <p className="text-[10px] text-slate-500 leading-relaxed mt-1">
              แอปพลิเคชันนี้ออกแบบมาสำหรับการให้บริการผู้ใช้ปริมาณมาก (Multi-tenant system) โดยในการจัดทำระบบจริง (Deployment) 
              ท่านต้องทำการแยกคีย์รหัสความปลอดภัยของลูกค้ารายย่อยออกจากกันในฐานข้อมูลของท่านเพื่อความถูกต้องและปลอดภัยของข้อมูล 
              ตัวแปรทั้งหมดถูกคัดกรองตาม Tenant ID ของผู้ใช้ปัจจุบัน
            </p>
          </div>

          <div className="flex justify-end pt-2 border-t border-slate-800">
            <button
              onClick={handleSave}
              className="bg-indigo-650 hover:bg-indigo-650 text-white text-xs font-semibold px-4 py-2 rounded transition-all cursor-pointer"
            >
              {saveSuccess ? 'บันทึกเรียบร้อย!' : 'บันทึกการตั้งค่า'}
            </button>
          </div>
        </div>
      )}

      {/* SubType 2: API Keys */}
      {subType === 'apikeys' && (
        <div className="flex flex-col gap-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">การตั้งค่ารหัส API Keys</h3>
            <p className="text-[10px] text-slate-500 mt-1">ตั้งค่าคีย์ของบุคคลที่สามเพื่อหลีกเลี่ยงระบบสแปมบล็อค</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold">2Captcha Solver API Key</label>
              <input
                type="password"
                value={captchaKey}
                onChange={(e) => setCaptchaKey(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500 font-mono"
              />
              <span className="text-[9px] text-slate-500">ใช้เชื่อมแก้แคปช่ารูปภาพสัญลักษณ์บนฟอร์มสมัคร</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold">Virtual SMS Number API Token</label>
              <input
                type="password"
                value={smsKey}
                onChange={(e) => setSmsKey(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500 font-mono"
              />
              <span className="text-[9px] text-slate-500">คีย์สำหรับบริการเช่าเบอร์ชั่วคราวรับรหัส OTP</span>
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-slate-800">
            <button
              onClick={handleSave}
              className="bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded transition-all cursor-pointer"
            >
              {saveSuccess ? 'บันทึกสำเร็จ!' : 'บันทึก API Keys'}
            </button>
          </div>
        </div>
      )}

      {/* SubType 3: Proxy Manager */}
      {subType === 'proxy' && (
        <div className="flex flex-col gap-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">โปรแกรมจัดการเซิร์ฟเวอร์ Proxy</h3>
            <p className="text-[10px] text-slate-500 mt-1">สับเปลี่ยนและตรวจสอบคุณภาพหมายเลขไอพีพร็อกซีของท่าน</p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <label className="text-slate-400 text-xs font-semibold">Proxy List (เขียนแยกบรรทัดละ 1 IP)</label>
              <div>
                <input
                  type="file"
                  id="proxy-file-upload"
                  accept=".txt,.csv"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const text = event.target?.result;
                      if (typeof text === 'string') {
                        setProxyInput(prev => prev ? prev + '\n' + text : text);
                      }
                    };
                    reader.readAsText(file);
                    e.target.value = '';
                  }}
                />
                <label 
                  htmlFor="proxy-file-upload"
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-[10px] font-semibold px-2 py-1 rounded transition-all cursor-pointer inline-flex items-center gap-1"
                >
                  <FileIcon size={12} /> อัปโหลดไฟล์ .txt
                </label>
              </div>
            </div>
            <textarea
              rows={6}
              value={proxyInput}
              onChange={(e) => setProxyInput(e.target.value)}
              placeholder="192.168.1.1:8080:username:password&#10;11.22.33.44:3128"
              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded p-3 focus:outline-none focus:border-indigo-500 font-mono resize-none w-full leading-normal"
            />
            <span className="text-[9px] text-slate-500">รองรับโปรโตคอล HTTP, HTTPS, SOCKS4 และ SOCKS5 ทั้งหมด</span>
          </div>

          <div className="flex justify-between pt-2 border-t border-slate-800">
            <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold px-4 py-2 rounded transition-all cursor-pointer">
              ทดสอบความเร็วไอพี (Speed Test)
            </button>
            <button
              onClick={handleSave}
              className="bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded transition-all cursor-pointer"
            >
              {saveSuccess ? 'อัปโหลดเรียบร้อย!' : 'ดาวน์โหลดและเชื่อม Proxy'}
            </button>
          </div>
        </div>
      )}

      {/* SubType 4: Captcha Solver */}
      {subType === 'captcha' && (
        <div className="flex flex-col gap-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">จัดการระบบถอดรหัสภาพ</h3>
            <p className="text-[10px] text-slate-500 mt-1">ปรับแต่งความแม่นยำในการถอดภาพภาพตรวจสอบความปลอดภัย</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold">บริการถอดรหัสภาพหลัก</label>
              <select className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500">
                <option>2Captcha (แนะนำ)</option>
                <option>Anti-Captcha</option>
                <option>DeathByCaptcha</option>
                <option>CapMonster (ระบบจำลองโมเดล AI)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-xs font-semibold">ระยะเวลารอแก้อัตโนมัติ (Delay)</label>
              <select className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500">
                <option>สุ่มหน่วงเวลา 1-3 วินาที (เลียนแบบมนุษย์)</option>
                <option>เร็วที่สุด (ทันทีที่ API ได้คำตอบ)</option>
                <option>ช้าที่สุด (ป้องกันคุกกี้สแกนสปายแวร์)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-slate-800">
            <button
              onClick={handleSave}
              className="bg-indigo-650 hover:bg-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded transition-all cursor-pointer"
            >
              {saveSuccess ? 'บันทึกสำเร็จ!' : 'บันทึกตั้งค่าแก้แคปช่า'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

// ==========================================
// 4. EMAIL DATABASE TAB (ฐานข้อมูล Email)
// ==========================================
interface EmailDbTabProps {
  records: EmailRecord[];
  onDeleteRecord: (id: string) => void;
  onExportData: () => void;
}

export function EmailDbTab({ records, onDeleteRecord, onExportData }: EmailDbTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [serviceFilter, setServiceFilter] = useState('ALL');

  const filtered = records.filter(record => {
    const matchesSearch = record.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesService = serviceFilter === 'ALL' || record.service === serviceFilter;
    return matchesSearch && matchesService;
  });

  return (
    <div className="max-w-6xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200">
      <div className="border-b border-slate-800 pb-4 mb-5 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">คลังเก็บรายการบัญชีอีเมลที่สมัครสำเร็จ</h3>
          <p className="text-[10px] text-slate-500 mt-1">สืบค้น คัดกรอง คัดลอก และดึงข้อมูลรหัสผ่านที่สมัครเรียบร้อยแล้ว</p>
        </div>
        <button
          onClick={onExportData}
          className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-3 py-2 rounded transition-all shadow-md cursor-pointer"
        >
          <DownloadIcon size={14} /> ส่งออกข้อมูลทั้งหมด (Export CSV/JSON)
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-4">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
            <SearchIcon size={14} />
          </span>
          <input
            type="text"
            placeholder="ค้นหาชื่ออีเมล..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded pl-9 pr-3 py-2 w-full focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
          <span className="text-[10px] text-slate-400 font-medium">กรองค่ายบริการ:</span>
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded px-2 py-1.5 focus:outline-none cursor-pointer"
          >
            <option value="ALL">แสดงทั้งหมด</option>
            <option value="Gmail (google.com)">Gmail</option>
            <option value="Yahoo">Yahoo</option>
            <option value="Outlook">Outlook</option>
            <option value="ProtonMail">ProtonMail</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold">
            <tr>
              <th className="p-3 w-10 text-center">#</th>
              <th className="p-3">ชื่ออีเมล</th>
              <th className="p-3">รหัสผ่านสำหรับล็อกอิน</th>
              <th className="p-3">บริการ</th>
              <th className="p-3 text-center">สถานะ</th>
              <th className="p-3 text-center">เวลาประทับ</th>
              <th className="p-3 text-right">การจัดทำ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-10 text-slate-500 font-medium">
                  ไม่พบรายการบัญชีที่ตรงกับข้อความค้นหาของท่าน
                </td>
              </tr>
            ) : (
              filtered.map((record, index) => (
                <tr key={record.id} className="hover:bg-slate-800/10 font-mono">
                  <td className="p-3 text-center text-slate-500">{index + 1}</td>
                  <td className="p-3 text-slate-200 font-sans font-medium">{record.email}</td>
                  <td className="p-3 text-slate-400 select-all cursor-help" title="ดับเบิลคลิกเพื่อเลือกคัดลอก">{record.passwordPlain}</td>
                  <td className="p-3 text-slate-400 font-sans">{record.service}</td>
                  <td className="p-3 text-center">
                    <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-bold ${
                      record.status === 'สำเร็จ' 
                        ? 'bg-emerald-950 border border-emerald-800 text-emerald-400' 
                        : record.status === 'รอดำเนินการ'
                        ? 'bg-amber-950 border border-amber-800 text-amber-400'
                        : 'bg-rose-950 border border-rose-800 text-rose-400'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="p-3 text-center text-slate-500">{record.time}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => onDeleteRecord(record.id)}
                      className="p-1 hover:bg-slate-800 text-slate-500 hover:text-rose-400 rounded transition-colors cursor-pointer inline-flex items-center justify-center"
                      title="ลบบันทึกบัญชี"
                    >
                      <DeleteIcon size={13} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// 5. SYSTEM LOGS TAB (บันทึกระบบ)
// ==========================================
interface LogsTabProps {
  logs: LogEntry[];
  onClearLogs: () => void;
}

export function LogsTab({ logs, onClearLogs }: LogsTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'ALL' || log.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-6xl mx-auto bg-white border border-slate-200 rounded-lg p-6 text-slate-800 shadow-sm">
      <div className="border-b border-slate-100 pb-4 mb-5 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-900 flex items-center gap-2">
            <ActivityIcon className="text-indigo-600" size={16} /> บันทึกการทำงานระบบ (System Execution Logs)
          </h3>
          <p className="text-[10px] text-slate-400 mt-1">ประวัติการทำงานของบอทลงทะเบียน สัญญาณเครือข่าย และสถานะ Captcha แบบเรียลไทม์</p>
        </div>
        <Tooltip content="ล้างประวัติการทำงานทั้งหมดในเซสชันนี้">
          <button
            onClick={onClearLogs}
            className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold px-3 py-2 rounded transition-all cursor-pointer shadow-sm"
          >
            <DeleteIcon size={13} /> ล้างบันทึกประวัติ
          </button>
        </Tooltip>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-4">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <SearchIcon size={14} />
          </span>
          <input
            type="text"
            placeholder="ค้นหาข้อความบันทึก..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded pl-9 pr-3 py-2 w-full focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          <span className="text-xs text-slate-500 font-medium">ประเภท:</span>
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/80">
            {['ALL', 'info', 'success', 'warning', 'error'].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase transition-all cursor-pointer ${
                  typeFilter === t
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {t === 'ALL' ? 'ทั้งหมด' : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Logs Display */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
        <div className="max-h-96 overflow-y-auto font-mono text-[11px] p-4 flex flex-col gap-2">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-8 text-slate-400">ไม่พบข้อมูลบันทึกระบบที่ต้องการค้นหา</div>
          ) : (
            filteredLogs.map((log) => {
              const badgeClass = 
                log.type === 'success' ? 'text-emerald-700 bg-emerald-50 border-emerald-200' :
                log.type === 'warning' ? 'text-amber-700 bg-amber-50 border-amber-200' :
                log.type === 'error' ? 'text-rose-700 bg-rose-50 border-rose-200' :
                'text-blue-700 bg-blue-50 border-blue-200';
              
              return (
                <div key={log.id} className="flex items-start gap-3 border-b border-slate-200/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-slate-400 shrink-0 select-none">[{log.timestamp}]</span>
                  <span className={`px-1.5 py-0.2 rounded border text-[9px] font-bold uppercase shrink-0 ${badgeClass}`}>
                    {log.type}
                  </span>
                  <span className="text-slate-750 leading-relaxed break-all">{log.message}</span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 6. PROFILE TAB (โปรไฟล์ & รายละเอียดการแยกฐานข้อมูล)
// ==========================================
interface ProfileTabProps {
  currentUser: UserProfile;
  userProfiles: UserProfile[];
  onSwitchUser: (userId: string) => void;
  onUpdateProfile: (profile: UserProfile) => void;
  onAddProfile?: (name: string, email: string, plan: string) => void;
  onRemoveProfile?: (userId: string) => void;
  onShowTour: () => void;
}

export function ProfileTab({ 
  currentUser, 
  userProfiles, 
  onSwitchUser, 
  onUpdateProfile, 
  onShowTour,
  onAddProfile,
  onRemoveProfile
}: ProfileTabProps) {
  // Local state for profile settings
  const [dbEngine, setDbEngine] = useState(currentUser.dbEngine || 'Isolated Sandbox (Local Web Storage)');
  const [dbHost, setDbHost] = useState(currentUser.dbHost || 'localhost:localstorage');
  const [passwordEncryption, setPasswordEncryption] = useState(currentUser.passwordEncryption ?? true);
  const [maskPassword, setMaskPassword] = useState(currentUser.maskPassword ?? false);
  const [webhookUrl, setWebhookUrl] = useState(currentUser.webhookUrl || '');
  const [exportSchema, setExportSchema] = useState(currentUser.exportSchema || 'Standard (Email, Password, Service)');

  // Status for saving settings
  const [saveStatus, setSaveStatus] = useState<string>('');

  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  const handleSaveSettings = () => {
    const updated: UserProfile = {
      ...currentUser,
      dbEngine,
      dbHost,
      passwordEncryption,
      maskPassword,
      webhookUrl,
      exportSchema
    };
    onUpdateProfile(updated);
    setSaveStatus('บันทึกสำเร็จ');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6 text-slate-700">
      
      {/* LEFT COLUMN: Profile info, Accounts management */}
      <div className="w-full lg:w-5/12 flex flex-col gap-6">
        
        {/* Active Account Details */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-4 mb-4">
            <div className={`w-14 h-14 rounded-full ${currentUser.avatarColor} flex items-center justify-center text-white font-bold text-lg shadow shrink-0`}>
              {getInitials(currentUser.name)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900 truncate">{currentUser.name}</h3>
                <span className="bg-indigo-50 border border-indigo-200 text-indigo-700 font-bold text-[8px] uppercase px-1.5 py-0.5 rounded shrink-0">
                  {currentUser.plan}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate">{currentUser.email}</p>
              <p className="text-[10px] text-slate-400 mt-0.5">สัญญาหมดอายุ: {currentUser.expireDate}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">รหัสบัญชีผู้ใช้ (User ID)</span>
              <span className="font-mono text-slate-600 bg-slate-50 px-1.5 py-0.5 rounded text-[10px] border border-slate-100">{currentUser.id}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-500">จำนวนอีเมลที่ผลิตแล้ว</span>
              <span className="font-bold text-slate-800">{currentUser.registeredCount.toLocaleString()} รายการ</span>
            </div>
          </div>
          
          <button
            onClick={onShowTour}
            className="w-full mt-4 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs py-2 rounded transition-all cursor-pointer border border-slate-200 text-center shadow-sm"
          >
            เปิดคำแนะนำสอนใช้งานระบบ
          </button>
        </div>

        {/* Multi-Account Switching and Management */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm">
          <div className="border-b border-slate-100 pb-2 mb-3">
            <h4 className="text-xs font-bold uppercase tracking-wider font-display text-slate-800">
              เซสชันบัญชีที่เข้าสู่ระบบไว้ (Signed-in Accounts)
            </h4>
            <p className="text-[9px] text-slate-400 mt-0.5">
              ระบบรองรับการจำลองผู้ใช้หลายท่าน โดยแยกที่เก็บข้อมูลของแต่ละท่านเด็ดขาด
            </p>
          </div>

          <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
            {userProfiles.map((p) => {
              const isActive = p.id === currentUser.id;
              return (
                <div 
                  key={p.id}
                  className={`flex items-center justify-between p-2 rounded-md transition-all ${
                    isActive 
                      ? 'bg-slate-50 border border-slate-200' 
                      : 'bg-white border border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <button
                    onClick={() => onSwitchUser(p.id)}
                    className="flex-1 flex items-center gap-2 text-left cursor-pointer"
                  >
                    <div className={`w-6 h-6 rounded-full ${p.avatarColor} flex items-center justify-center text-white text-[9px] font-bold shrink-0 shadow-sm`}>
                      {getInitials(p.name)}
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-slate-800 block truncate">{p.name}</span>
                      <span className="text-[9px] text-slate-400 block truncate">{p.email}</span>
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 pl-2">
                    {isActive && (
                      <span className="text-[8px] bg-indigo-55 border border-indigo-200 text-indigo-700 font-bold px-1.5 py-0.5 rounded shadow-sm">
                        ใช้งานอยู่
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Profile settings & Database tenant policy */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Tenant Configuration Settings Panel */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
          <div className="border-b border-slate-100 pb-3 mb-5 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider font-display text-slate-800 flex items-center gap-1.5">
                <SettingIcon size={14} className="text-indigo-600" /> การตั้งค่าฐานข้อมูลระดับโปรไฟล์ผู้เช่า (Profile Tenant Settings)
              </h4>
              <p className="text-[10px] text-slate-400 mt-1">
                ระบุโครงสร้างและสเปกฐานข้อมูลแยกส่วน (Data Isolation Engine) ของบัญชีปัจจุบัน
              </p>
            </div>
            {saveStatus && (
              <span className="text-[10px] bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold px-2 py-0.5 rounded">
                {saveStatus}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-5">
            
            {/* Setting 1: DB Isolation Engine */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5">
                <label className="text-slate-700 text-xs font-semibold">1. สเปกเลเยอร์การแยกข้อมูล (Database Tenant Isolation)</label>
                <Tooltip content="ระบบรองรับทั้งการแยก Sandbox ท้องถิ่น และเชื่อมต่อไปยังเซิร์ฟเวอร์ PostgreSQL ภายนอก">
                  <HelpCircleIcon size={12} className="text-slate-400 cursor-help" />
                </Tooltip>
              </div>
              <select
                value={dbEngine}
                onChange={(e) => {
                  setDbEngine(e.target.value);
                  if (e.target.value === 'Isolated Sandbox (Local Web Storage)') {
                    setDbHost('localhost:localstorage');
                  } else {
                    setDbHost('postgresql-primary.internal:5432/automail_prod');
                  }
                }}
                className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="Isolated Sandbox (Local Web Storage)">Isolated Sandbox (จำลองแยกข้อมูลในบราวเซอร์)</option>
                <option value="Shared PostgreSQL Server (Multi-Tenant)">Shared PostgreSQL Server (ฐานข้อมูลหลักแบบใช้ Tenant ID ร่วมกัน)</option>
                <option value="Dedicated PostgreSQL Schema (Enterprise Only)">Dedicated PostgreSQL Schema (แยกฟิสิคัลสกีมาต่างหากเพื่อความปลอดภัยสูงสุด)</option>
              </select>
            </div>

            {/* Setting 2: DB Connection String */}
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-700 text-xs font-semibold">ที่อยู่โฮสต์เซิร์ฟเวอร์ (Database Connection Host / URL)</label>
              <input
                type="text"
                value={dbHost}
                onChange={(e) => setDbHost(e.target.value)}
                disabled={dbEngine === 'Isolated Sandbox (Local Web Storage)'}
                className="bg-slate-50 border border-slate-200 text-slate-650 disabled:text-slate-400 disabled:bg-slate-50/50 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500 font-mono"
              />
              <span className="text-[9px] text-slate-400">
                หมายเหตุในระยะจำลอง: ข้อมูลจำลองจะแยกกลุ่มให้อัตโนมัติทาง Client-side แต่เมื่อระบบเปิดใช้งานจริงบน Production จะต้องลงข้อมูลแยกโครงสร้างเพื่อความสอดคล้องอย่างสมบูรณ์
              </span>
            </div>

            <hr className="border-slate-100 my-1" />

            {/* Setting 3: Credentials Security & Encrypted Toggles */}
            <div className="flex flex-col gap-3">
              <span className="text-slate-700 text-xs font-semibold">2. ความปลอดภัยของการเก็บบันทึกรหัสผ่าน (Credentials Cryptography)</span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded border border-slate-200 flex items-start justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-800">เข้ารหัสรหัสผ่านแบบ AES-256</span>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      เข้ารหัสรหัสผ่านที่สมัครเสร็จสิ้นก่อนส่งเข้าสู่ตารางฐานข้อมูลหลัก
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={passwordEncryption}
                    onChange={(e) => setPasswordEncryption(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-white border-slate-200 rounded focus:ring-indigo-55 shrink-0 mt-0.5 cursor-pointer"
                  />
                </div>

                <div className="p-3 bg-slate-50 rounded border border-slate-200 flex items-start justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-800">ปกปิดข้อมูลในหน้าเว็บ (Mask Passwords)</span>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      บังคับแสดงผลรหัสผ่านเป็นสัญลักษณ์วงกลมสีดำ เพื่อความปลอดภัยทางสายตา
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={maskPassword}
                    onChange={(e) => setMaskPassword(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-white border-slate-200 rounded focus:ring-indigo-55 shrink-0 mt-0.5 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <hr className="border-slate-100 my-1" />

            {/* Setting 4: Automation Dispatch Webhooks */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-700 text-xs font-semibold">3. บริการส่งต่อและแจ้งเตือนภายนอก (Real-time Integration Webhook)</span>
                <Tooltip content="ส่งข้อมูลรหัสอีเมลที่ผลิตได้ ไปยังโปรแกรม Discord / Slack ของทีมคุณแบบเรียลไทม์">
                  <HelpCircleIcon size={12} className="text-slate-400 cursor-help" />
                </Tooltip>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-2 flex flex-col gap-1">
                  <label className="text-[10px] text-slate-400 font-semibold">Webhook Destination URL</label>
                  <input
                    type="text"
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    placeholder="เช่น https://discord.com/api/webhooks/..."
                    className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-slate-400 font-semibold">รูปแบบข้อมูลส่งออก (Payload Format)</label>
                  <select
                    value={exportSchema}
                    onChange={(e) => setExportSchema(e.target.value)}
                    className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="Standard (Email, Password, Service)">Standard JSON Payload</option>
                    <option value="Detailed (Email, Password, Proxy IP, Timestamp, Tenant)">Detailed CSV Format</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100 mt-2">
              <button
                onClick={handleSaveSettings}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-5 py-2 rounded transition-all cursor-pointer shadow-sm"
              >
                บันทึกการตั้งค่าทั้งหมด
              </button>
            </div>

          </div>
        </div>

        {/* Database Separator Compliance Advisory */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
          <div className="flex gap-3 items-start">
            <SecuredIcon className="text-amber-700 shrink-0 mt-0.5" size={16} />
            <div className="flex flex-col gap-1 text-xs">
              <span className="font-bold text-amber-900">ประกาศสำคัญสำหรับการเปิดใช้ระบบจริง (Production Deployment Requirements)</span>
              <p className="text-amber-800 leading-normal text-justify">
                ระบบจำลองชุดนี้ มีการจำลองพฤติกรรมแยกฐานข้อมูล (Data Isolation Layer) ด้วย Client-side Key Mapping เพื่ออำนวยความสะดวกในการทดสอบฟังก์ชันผู้ใช้หลายรายพร้อมกันแบบออฟไลน์
              </p>
              <p className="text-amber-800 leading-normal text-justify font-semibold mt-1">
                เพื่อความปลอดภัยสูงสุดและสอดคล้องตามกฎหมายข้อมูลส่วนบุคคล เมื่อเปิดใช้งานจริงในสภาพแวดล้อม Production ท่านต้องติดตั้งโครงสร้างระบบจัดการฐานข้อมูลแยกพอร์ต แยกสกีมาตารางข้อมูลเด็ดขาด (Physical database/schema separation) หรือตั้งค่า Row Level Security (RLS) เพื่อค้ำประกันว่าข้อมูลแต่ละบัญชีแยกกันโดยสิ้นเชิงและไม่ปะปนกันโดยเด็ดขาด
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
