import React, { useState } from 'react';
import { 
  SettingIcon, KeyIcon, InternetIcon, SecuredIcon, SaveIcon, CheckCircleIcon
} from 'tdesign-icons-react';
import { RegisterTaskConfig } from '../../types';
import { CreateMultiPathGatewayLineWizard } from '../CreateMultiPathGatewayLineWizard';

interface SettingsTabProps {
  subType: 'config' | 'proxy' | 'apikeys' | 'captcha';
  config: RegisterTaskConfig;
  onChangeConfig: (newConfig: Partial<RegisterTaskConfig>) => void;
  onLoadProxy: (proxyText: string) => void;
}

export function SettingsTab({ subType, config, onChangeConfig, onLoadProxy }: SettingsTabProps) {
  const [captchaKey, setCaptchaKey] = useState('2c_982b6c167d4b9c9b1f93');
  const [smsKey, setSmsKey] = useState('sms_api_f9328cd210');
  const [proxyInput, setProxyInput] = useState(config.proxyText || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    onLoadProxy(proxyInput);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200">
      {subType === 'config' && (
        <div className="flex flex-col gap-5">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">การตั้งค่าพารามิเตอร์อัตโนมัติ</h3>
            <p className="text-[10px] text-slate-500 mt-1">ปรับแต่งรูปแบบของชื่อผู้ใช้และโดเมนที่จะสมัคร</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400">รูปแบบชื่อและนามสกุล (Name Format)</label>
              <select 
                value={config.nameFormat}
                onChange={(e) => onChangeConfig({ nameFormat: e.target.value })}
                className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded p-2 focus:border-indigo-500 focus:outline-none"
              >
                <option value="Random English (US)">สุ่มภาษาอังกฤษ (US)</option>
                <option value="Random Thai">สุ่มภาษาไทย</option>
                <option value="Custom List">ดึงจากไฟล์รายชื่อ (Custom List)</option>
              </select>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-slate-400">ความเร็วในการส่งคำขอ (Request Rate)</label>
              <select 
                value={config.speed}
                onChange={(e) => onChangeConfig({ speed: parseInt(e.target.value) })}
                className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded p-2 focus:border-indigo-500 focus:outline-none"
              >
                <option value={1}>ช้ามาก (1 req/s) - ปลอดภัยสูงสุด</option>
                <option value={5}>ปกติ (5 req/s) - แนะนำ</option>
                <option value={10}>เร็ว (10 req/s)</option>
                <option value={20}>เร็วมาก (20 req/s) - เสี่ยงถูกแบน</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {subType === 'proxy' && (
        <div className="flex flex-col gap-5">
          <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
            <InternetIcon size={18} className="text-indigo-400" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">จัดการ Proxy (Proxy Manager)</h3>
              <p className="text-[10px] text-slate-500 mt-1">หลีกเลี่ยงการถูกแบนด้วยการหมุนเวียน IP ทุกครั้งที่ส่งคำขอสมัคร</p>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-400">รายการ Proxy (รูปแบบ: IP:Port หรือ IP:Port:User:Pass)</label>
              <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                รองรับ HTTP, SOCKS4, SOCKS5
              </span>
            </div>
            <textarea
              value={proxyInput}
              onChange={(e) => setProxyInput(e.target.value)}
              placeholder="192.168.1.1:8080\n10.0.0.1:3128:user:pass"
              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs rounded p-3 h-48 focus:border-indigo-500 focus:outline-none font-mono"
            />
          </div>
          
          <div className="flex justify-between items-center mt-2">
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                checked={config.useProxy}
                onChange={(e) => onChangeConfig({ useProxy: e.target.checked })}
                className="w-4 h-4 text-indigo-600 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"
              />
              <span className="text-xs text-slate-300">เปิดใช้งาน Proxy Rotation อัตโนมัติ</span>
            </div>
            
            <button 
              onClick={handleSave}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {saveSuccess ? <span className="text-emerald-300">บันทึกสำเร็จ</span> : "บันทึกและตรวจสอบ"}
            </button>
          </div>

          {/* 4-Step Wizard for Tencent EdgeOne CreateMultiPathGatewayLine */}
          <div className="mt-6 pt-6 border-t border-slate-800">
            <CreateMultiPathGatewayLineWizard
              onAddProxyToPool={(newAddress) => {
                const updated = proxyInput ? `${proxyInput}\n${newAddress}` : newAddress;
                setProxyInput(updated);
                onLoadProxy(updated);
                setSaveSuccess(true);
                setTimeout(() => setSaveSuccess(false), 2000);
              }}
            />
          </div>
        </div>
      )}

      {subType === 'apikeys' && (
        <div className="flex flex-col gap-5">
          <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
            <KeyIcon size={18} className="text-emerald-400" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">API แก้แคปช่าและ SMS (External Services)</h3>
              <p className="text-[10px] text-slate-500 mt-1">ตั้งค่ารหัส API ของผู้ให้บริการภายนอกเพื่อหลุดพ้นการป้องกัน</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg flex flex-col gap-3">
              <h4 className="text-xs font-bold text-slate-300">Captcha Solver (2Captcha / Anti-Captcha)</h4>
              <p className="text-[10px] text-slate-500">ใส่ API Key สำหรับบริการรับจ้างแก้แคปช่า (ภาพ/reCAPTCHA)</p>
              <input 
                type="password" 
                value={captchaKey}
                onChange={(e) => setCaptchaKey(e.target.value)}
                className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded p-2 focus:border-indigo-500 focus:outline-none font-mono"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] text-emerald-500 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ยอดคงเหลือ: $4.50</span>
                <button className="text-indigo-400 hover:text-indigo-300 text-[10px] underline">ตรวจสอบ API</button>
              </div>
            </div>
            
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg flex flex-col gap-3">
              <h4 className="text-xs font-bold text-slate-300">SMS Receive API (5sim / SMS-Activate)</h4>
              <p className="text-[10px] text-slate-500">สำหรับขั้นตอนยืนยันเบอร์โทร (OTP Bypass)</p>
              <input 
                type="password" 
                value={smsKey}
                onChange={(e) => setSmsKey(e.target.value)}
                className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded p-2 focus:border-indigo-500 focus:outline-none font-mono"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-[10px] text-rose-500 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> ยอดคงเหลือ: $0.00 (โปรดเติมเงิน)</span>
                <button className="text-indigo-400 hover:text-indigo-300 text-[10px] underline">ตรวจสอบ API</button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {subType === 'captcha' && (
        <div className="flex flex-col gap-5">
           <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
            <SecuredIcon size={18} className="text-rose-400" />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">ความปลอดภัยของระบบ (System Security)</h3>
              <p className="text-[10px] text-slate-500 mt-1">ตั้งค่าความปลอดภัยของ Sandbox และการลบร่องรอย</p>
            </div>
          </div>
          
          <div className="bg-slate-950 border border-slate-800 rounded p-4 flex flex-col gap-4">
             <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-300">เข้ารหัสฐานข้อมูลอีเมล (Local Encryption)</span>
                <span className="text-[10px] text-slate-500">เข้ารหัสรหัสผ่านที่สุ่มได้ก่อนบันทึกลง Local Storage</span>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"/>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-300">ลบประวัติการทำงาน (Clear Execution Traces)</span>
                <span className="text-[10px] text-slate-500">ล้าง log และ cache อัตโนมัติเมื่อปิดโปรแกรม</span>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"/>
            </div>
             <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-300">สุ่มค่า Fingerprint เบราว์เซอร์</span>
                <span className="text-[10px] text-slate-500">ปลอมค่า User-Agent, Canvas, WebGL เพื่อหลบ Bot Detection</span>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 bg-slate-900 border-slate-800 rounded focus:ring-indigo-500"/>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
