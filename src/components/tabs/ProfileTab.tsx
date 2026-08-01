import React, { useState } from 'react';
import { 
  SecuredIcon, SettingIcon, HelpCircleIcon, UserIcon, ActivityIcon, FileIcon, DownloadIcon
} from 'tdesign-icons-react';
import { UserProfile } from '../../types';
import Tooltip from '../Tooltip';

interface ProfileTabProps {
  currentUser: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  onAddProfile?: (name: string, email: string, plan: string) => void;
  onRemoveProfile?: (userId: string) => void;
  onShowTour: () => void;
}

export function ProfileTab({ 
  currentUser, 
  onUpdateProfile, 
  onShowTour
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

  const handleDownloadReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      profile: currentUser,
      settings: {
        dbEngine,
        dbHost,
        passwordEncryption,
        maskPassword,
        webhookUrl,
        exportSchema
      }
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `account_report_${currentUser.id}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6 text-slate-200">
      
      {/* LEFT COLUMN: Profile info, Accounts management */}
      <div className="w-full lg:w-5/12 flex flex-col gap-6">
        
        {/* Active Account Details */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 shadow-sm">
          <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-4">
            <div className={`w-14 h-14 rounded-full ${currentUser.avatarColor} flex items-center justify-center text-white font-bold text-lg shadow-sm border border-slate-700/50 shrink-0`}>
              {getInitials(currentUser.name)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-100 truncate">{currentUser.name}</h3>
                <span className="bg-indigo-950/60 border border-indigo-800/60 text-indigo-400 font-bold text-[8px] uppercase px-1.5 py-0.5 rounded shrink-0">
                  {currentUser.plan}
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">{currentUser.email}</p>
              <p className="text-[10px] text-slate-500 mt-0.5">สัญญาหมดอายุ: {currentUser.expireDate}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">รหัสบัญชีผู้ใช้ (User ID)</span>
              <span className="font-mono text-slate-300 bg-slate-950 px-1.5 py-0.5 rounded text-[10px] border border-slate-800">{currentUser.id}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">จำนวนอีเมลที่ผลิตแล้ว</span>
              <span className="font-bold text-indigo-400">{currentUser.registeredCount.toLocaleString()} รายการ</span>
            </div>
          </div>
          
          <button
            onClick={onShowTour}
            className="w-full mt-5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs py-2 rounded transition-all cursor-pointer border border-slate-700 text-center shadow-sm flex items-center justify-center gap-2"
          >
            <HelpCircleIcon size={14} /> เปิดคำแนะนำสอนใช้งานระบบ
          </button>
          
          <button
            onClick={handleDownloadReport}
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2 rounded transition-all cursor-pointer border border-indigo-700 text-center shadow-sm flex items-center justify-center gap-2"
          >
            <DownloadIcon size={14} /> Export Account Report
          </button>
        </div>
      </div>

      {/* RIGHT COLUMN: Profile settings & Database tenant policy */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Tenant Configuration Settings Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 shadow-sm">
          <div className="border-b border-slate-800 pb-3 mb-5 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider font-display text-slate-100 flex items-center gap-1.5">
                <SettingIcon size={16} className="text-indigo-500" /> การตั้งค่าฐานข้อมูลระดับโปรไฟล์ผู้เช่า (Profile Tenant Settings)
              </h4>
              <p className="text-[10px] text-slate-500 mt-1">
                ระบุโครงสร้างและสเปกฐานข้อมูลแยกส่วน (Data Isolation Engine) ของบัญชีปัจจุบัน
              </p>
            </div>
            {saveStatus && (
              <span className="text-[10px] bg-emerald-950/50 border border-emerald-900 text-emerald-400 font-bold px-2 py-1 rounded">
                {saveStatus}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-5">
            
            {/* Setting 1: DB Isolation Engine */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-1.5">
                <label className="text-slate-300 text-xs font-semibold">1. สเปกเลเยอร์การแยกข้อมูล (Database Tenant Isolation)</label>
                <Tooltip content="ระบบรองรับทั้งการแยก Sandbox ท้องถิ่น และเชื่อมต่อไปยังเซิร์ฟเวอร์ PostgreSQL ภายนอก">
                  <HelpCircleIcon size={12} className="text-slate-500 cursor-help" />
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
                className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="Isolated Sandbox (Local Web Storage)">Isolated Sandbox (จำลองแยกข้อมูลในบราวเซอร์)</option>
                <option value="Shared PostgreSQL Server (Multi-Tenant)">Shared PostgreSQL Server (ฐานข้อมูลหลักแบบใช้ Tenant ID ร่วมกัน)</option>
                <option value="Dedicated PostgreSQL Schema (Enterprise Only)">Dedicated PostgreSQL Schema (แยกฟิสิคัลสกีมาต่างหากเพื่อความปลอดภัยสูงสุด)</option>
              </select>
            </div>

            {/* Setting 2: DB Connection String */}
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-xs font-semibold">ที่อยู่โฮสต์เซิร์ฟเวอร์ (Database Connection Host / URL)</label>
              <input
                type="text"
                value={dbHost}
                onChange={(e) => setDbHost(e.target.value)}
                disabled={dbEngine === 'Isolated Sandbox (Local Web Storage)'}
                className="bg-slate-950 border border-slate-800 text-slate-300 disabled:text-slate-500 disabled:bg-slate-950/50 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500 font-mono"
              />
              <span className="text-[9px] text-slate-500">
                หมายเหตุในระยะจำลอง: ข้อมูลจำลองจะแยกกลุ่มให้อัตโนมัติทาง Client-side แต่เมื่อระบบเปิดใช้งานจริงบน Production จะต้องลงข้อมูลแยกโครงสร้างเพื่อความสอดคล้องอย่างสมบูรณ์
              </span>
            </div>

            <hr className="border-slate-800 my-1" />

            {/* Setting 3: Credentials Security & Encrypted Toggles */}
            <div className="flex flex-col gap-3">
              <span className="text-slate-300 text-xs font-semibold">2. ความปลอดภัยของการเก็บบันทึกรหัสผ่าน (Credentials Cryptography)</span>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3 bg-slate-950 rounded border border-slate-800 flex items-start justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-200">เข้ารหัสรหัสผ่านแบบ AES-256</span>
                    <p className="text-[9px] text-slate-500 mt-0.5">
                      เข้ารหัสรหัสผ่านที่สมัครเสร็จสิ้นก่อนส่งเข้าสู่ตารางฐานข้อมูลหลัก
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={passwordEncryption}
                    onChange={(e) => setPasswordEncryption(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500 shrink-0 mt-0.5 cursor-pointer"
                  />
                </div>
                <div className="p-3 bg-slate-950 rounded border border-slate-800 flex items-start justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-slate-200">ปกปิดข้อมูลในหน้าเว็บ (Mask Passwords)</span>
                    <p className="text-[9px] text-slate-500 mt-0.5">
                      บังคับแสดงผลรหัสผ่านเป็นสัญลักษณ์วงกลมสีดำ เพื่อความปลอดภัยทางสายตา
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={maskPassword}
                    onChange={(e) => setMaskPassword(e.target.checked)}
                    className="w-4 h-4 text-indigo-600 accent-indigo-500 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500 shrink-0 mt-0.5 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <hr className="border-slate-800 my-1" />

            {/* Setting 4: Automation Dispatch Webhooks */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-1.5">
                <span className="text-slate-300 text-xs font-semibold">3. บริการส่งต่อและแจ้งเตือนภายนอก (Real-time Integration Webhook)</span>
                <Tooltip content="ส่งข้อมูลรหัสอีเมลที่ผลิตได้ ไปยังโปรแกรม Discord / Slack ของทีมคุณแบบเรียลไทม์">
                  <HelpCircleIcon size={12} className="text-slate-500 cursor-help" />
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
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded px-3 py-1.5 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-slate-400 font-semibold">รูปแบบข้อมูลส่งออก (Payload Format)</label>
                  <select
                    value={exportSchema}
                    onChange={(e) => setExportSchema(e.target.value)}
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded px-2.5 py-1.5 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="Standard (Email, Password, Service)">Standard JSON Payload</option>
                    <option value="Detailed (Email, Password, Proxy IP, Timestamp, Tenant)">Detailed CSV Format</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-800 mt-2">
              <button
                onClick={handleSaveSettings}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2 rounded transition-all cursor-pointer shadow-sm flex items-center gap-2"
              >
                บันทึกการตั้งค่าทั้งหมด
              </button>
            </div>

          </div>
        </div>

        {/* Database Separator Compliance Advisory */}
        <div className="bg-amber-950/30 border border-amber-900/50 rounded-lg p-5">
          <div className="flex gap-3 items-start">
            <SecuredIcon className="text-amber-500 shrink-0 mt-0.5" size={16} />
            <div className="flex flex-col gap-1.5 text-xs">
              <span className="font-bold text-amber-500">ประกาศสำคัญสำหรับการเปิดใช้ระบบจริง (Production Deployment Requirements)</span>
              <p className="text-amber-200/70 leading-relaxed text-justify">
                ระบบจำลองชุดนี้ มีการจำลองพฤติกรรมแยกฐานข้อมูล (Data Isolation Layer) ด้วย Client-side Key Mapping เพื่ออำนวยความสะดวกในการทดสอบฟังก์ชันผู้ใช้หลายรายพร้อมกันแบบออฟไลน์
              </p>
              <p className="text-amber-200/90 leading-relaxed text-justify font-semibold mt-1">
                เพื่อความปลอดภัยสูงสุดและสอดคล้องตามกฎหมายข้อมูลส่วนบุคคล เมื่อเปิดใช้งานจริงในสภาพแวดล้อม Production ท่านต้องติดตั้งโครงสร้างระบบจัดการฐานข้อมูลแยกพอร์ต แยกสกีมาตารางข้อมูลเด็ดขาด (Physical database/schema separation) หรือตั้งค่า Row Level Security (RLS) เพื่อค้ำประกันว่าข้อมูลแต่ละบัญชีแยกกันโดยสิ้นเชิงและไม่ปะปนกันโดยเด็ดขาด
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
