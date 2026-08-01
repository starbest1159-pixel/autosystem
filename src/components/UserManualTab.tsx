import React from 'react';
import { HelpCircleIcon, InfoCircleIcon, ControlPlatformIcon, ServerIcon, SettingIcon, InternetIcon } from 'tdesign-icons-react';

export default function UserManualTab() {
  return (
    <div className="max-w-5xl mx-auto bg-white border border-slate-200 rounded-lg p-8 text-slate-800 shadow-sm">
      <div className="border-b border-slate-100 pb-5 mb-8">
        <h2 className="text-xl font-bold font-display text-slate-900 flex items-center gap-3">
          <HelpCircleIcon className="text-indigo-600" size={24} />
          คู่มือการใช้งานระบบ AutoMail Pro
        </h2>
        <p className="text-sm text-slate-500 mt-2">
          คำแนะนำการใช้งานแบบละเอียด ระบบโครงสร้าง และการตั้งค่าที่จำเป็นสำหรับการรันบอทสมัครอีเมลอัตโนมัติ
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Nav Menu within Manual */}
        <div className="md:col-span-1 border-r border-slate-100 pr-4 hidden md:block">
          <h4 className="text-xs font-bold uppercase text-slate-400 mb-4 tracking-wider">หัวข้อคู่มือ</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#section-overview" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 py-1.5 transition-colors">
                <InfoCircleIcon size={16} /> โครงสร้างระบบ
              </a>
            </li>
            <li>
              <a href="#section-workflow" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 py-1.5 transition-colors">
                <ControlPlatformIcon size={16} /> ขั้นตอนการรันบอท
              </a>
            </li>
            <li>
              <a href="#section-proxy" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 py-1.5 transition-colors">
                <InternetIcon size={16} /> การตั้งค่า Proxy
              </a>
            </li>
            <li>
              <a href="#section-api" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 py-1.5 transition-colors">
                <SettingIcon size={16} /> API และ Captcha
              </a>
            </li>
            <li>
              <a href="#section-security" className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 py-1.5 transition-colors">
                <ServerIcon size={16} /> ความปลอดภัยและข้อมูล
              </a>
            </li>
          </ul>
        </div>

        {/* Right Content */}
        <div className="md:col-span-2 space-y-10">
          
          <section id="section-overview">
            <h3 className="text-lg font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 inline-block">1. โครงสร้างระบบ (System Overview)</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              AutoMail Pro เป็นระบบจัดการและรันคำสั่งบอทอัตโนมัติ (Automation Bot) เพื่อลงทะเบียนบัญชีอีเมล 
              รองรับผู้ให้บริการหลัก ได้แก่ Gmail, Outlook, Yahoo และ ProtonMail โดยทำงานในรูปแบบ Multi-tenant 
              แยกฐานข้อมูลของแต่ละผู้ใช้งาน (Profile) ออกจากกันอย่างเด็ดขาด 
            </p>
            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg text-sm text-indigo-800 flex gap-3">
              <InfoCircleIcon size={20} className="shrink-0 mt-0.5" />
              <p>
                ในเวอร์ชันนี้ข้อมูลของคุณจะถูกจัดเก็บอยู่ใน <strong>Local Storage</strong> ของเบราว์เซอร์ 
                หากล้างแคชเบราว์เซอร์ ข้อมูลจะสูญหาย กรุณา Export (ส่งออก) ข้อมูลสม่ำเสมอ
              </p>
            </div>
          </section>

          <section id="section-workflow">
            <h3 className="text-lg font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 inline-block">2. ขั้นตอนการรันบอท (Automation Workflow)</h3>
            <ol className="list-decimal list-inside space-y-3 text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="text-slate-800">ตั้งค่าเป้าหมาย:</strong> ไปที่เมนู <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">เริ่มงานใหม่ (Start Tab)</span> เลือกบริการอีเมลที่ต้องการ (เช่น Gmail)
              </li>
              <li>
                <strong className="text-slate-800">กำหนดตัวแปร:</strong> เลือกว่าจะใช้ระบบสุ่มชื่อแบบใด, ใส่ Domain หรือไม่, และกำหนดจำนวนอีเมลที่ต้องการสมัคร (Target Count)
              </li>
              <li>
                <strong className="text-slate-800">ความเร็ว (Speed Rate):</strong> ปรับความเร็วในการรันคำสั่ง แนะนำให้ใช้ความเร็วแบบ "เลียนแบบธรรมชาติ" เพื่อลดโอกาสการถูกแบน (Ban Rate)
              </li>
              <li>
                <strong className="text-slate-800">เริ่มงาน:</strong> กดปุ่ม "เริ่มทำงาน" บอทจะลงคิวและรันตามลำดับ คุณสามารถดูสถานะแบบ Real-time ได้ที่หน้า <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">Dashboard</span> หรือ <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">System Logs</span>
              </li>
            </ol>
          </section>

          <section id="section-proxy">
            <h3 className="text-lg font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 inline-block">3. การจัดการ Proxy (Proxy Manager)</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              การสมัครอีเมลจำนวนมากจาก IP เดียวกันจะถูกบล็อกทันที คุณต้องตั้งค่า Proxy เพื่อให้บอทสลับ IP อัตโนมัติทุกครั้งที่สมัคร
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 mb-4">
              <li>ไปที่แท็บ <span className="font-semibold text-slate-700">Proxy</span> ใต้เมนูตั้งค่า</li>
              <li>นำเข้ารายการ Proxy (รองรับ HTTP, SOCKS5) ในรูปแบบ <code>IP:Port</code> หรือ <code>IP:Port:Username:Password</code></li>
              <li>กด <strong>บันทึกและตรวจสอบ</strong> ระบบจะคัดกรอง Proxy ที่ใช้งานได้จริงก่อนนำไปรัน</li>
            </ul>
          </section>

          <section id="section-api">
            <h3 className="text-lg font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 inline-block">4. การเชื่อมต่อ API (Captcha & SMS)</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              สำหรับขั้นตอนที่ถูกท้าทายด้วยรูปภาพ (Captcha) หรือบังคับยืนยันเบอร์มือถือ (OTP)
            </p>
            <div className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
                <h5 className="font-bold text-slate-800 text-sm mb-1">Captcha Solver</h5>
                <p className="text-xs text-slate-600">
                  รองรับ 2Captcha, Anti-Captcha นำ API Key มาใส่ในเมนู <strong>API Keys</strong> เพื่อให้ระบบส่งภาพไปถอดรหัสอัตโนมัติ
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
                <h5 className="font-bold text-slate-800 text-sm mb-1">SMS Virtual Number</h5>
                <p className="text-xs text-slate-600">
                  เชื่อมต่อ API บริการเช่าเบอร์ชั่วคราว เมื่อถึงขั้นตอนยืนยันตัวตน ระบบจะเช่าเบอร์และดึงรหัส OTP มากรอกให้อัตโนมัติ
                </p>
              </div>
            </div>
          </section>

          <section id="section-security">
            <h3 className="text-lg font-bold text-slate-800 mb-3 border-b-2 border-indigo-100 inline-block">5. ความปลอดภัยและฐานข้อมูล</h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              รหัสผ่านที่สุ่มสร้างและสมัครสำเร็จ จะถูกบันทึกในฐานข้อมูลแยกส่วน (Isolated Sandbox) ของแต่ละโปรไฟล์
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-slate-600">
              <li>รหัสผ่านจะถูกเข้ารหัสก่อนแสดงผล</li>
              <li>คุณสามารถ <strong>ส่งออก (Export)</strong> บัญชีทั้งหมดเป็นไฟล์ JSON/CSV ได้ที่แท็บฐานข้อมูลอีเมล</li>
              <li>ระวังผู้แอบอ้าง หากต้องการอัปเกรดระบบจริง (Production Server) ติดต่อผ่าน LINE: <strong>@255yxtaf</strong> เท่านั้น</li>
            </ul>
          </section>

        </div>
      </div>
    </div>
  );
}
