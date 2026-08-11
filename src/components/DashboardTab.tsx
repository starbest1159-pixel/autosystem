import React, { useState } from 'react';
import { 
  PlayIcon, StopIcon, RefreshIcon, SecuredIcon, 
  SearchIcon, DownloadIcon, DeleteIcon, SettingIcon, DataBaseIcon, HelpCircleIcon 
} from 'tdesign-icons-react';
import { Button, Input, Select, Switch, Textarea, InputNumber, Pagination } from 'tdesign-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType, NameFormatType } from '../types';
import Tooltip from './Tooltip';
import { GatewayMetricsChart } from './GatewayMetricsChart';
import { AiPerformanceSummaryWidget } from './AiPerformanceSummaryWidget';

interface DashboardTabProps {
  currentUser: UserProfile;
  config: RegisterTaskConfig;
  onChangeConfig: (newConfig: Partial<RegisterTaskConfig>) => void;
  records: EmailRecord[];
  onDeleteRecord: (id: string) => void;
  logs: LogEntry[];
  onClearLogs: () => void;
  isRunning: boolean;
  onStartSimulation: () => void;
  onStopSimulation: () => void;
  onResetSimulation: () => void;
  simulationProgress: number;
  simulationSuccessCount: number;
  simulationFailCount: number;
  simulationPendingCount: number;
  simulationTotalCount: number;
  onExportData: () => void;
  onLoadProxy: (text: string) => void;
  notificationPermission: NotificationPermission;
  onRequestNotificationPermission: () => void;
}

export default function DashboardTab({
  currentUser,
  config,
  onChangeConfig,
  records,
  onDeleteRecord,
  logs,
  onClearLogs,
  isRunning,
  onStartSimulation,
  onStopSimulation,
  onResetSimulation,
  simulationProgress,
  simulationSuccessCount,
  simulationFailCount,
  simulationPendingCount,
  simulationTotalCount,
  onExportData,
  onLoadProxy,
  notificationPermission,
  onRequestNotificationPermission,
}: DashboardTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [proxyInput, setProxyInput] = useState(config.proxyText);

  // Helper to format remaining time based on 72 seconds per email (2 hours per 100 emails)
  const formatETA = (seconds: number) => {
    if (seconds <= 0) return '0 นาที';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) {
      return `${h} ชม. ${m} นาที`;
    }
    if (m > 0) {
      return `${m} นาที ${s} วินาที`;
    }
    return `${s} วินาที`;
  };

  // Filter records based on search term
  const filteredRecords = records.filter(record => 
    record.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage) || 1;
  const paginatedRecords = filteredRecords.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleLoadProxyClick = () => {
    onLoadProxy(proxyInput);
  };

  // Generate a mock mini bar chart using SVG to avoid external lib complex sizing issues inside iframe
  const renderMiniChart = (color: string, dataSeed: number) => {
    // Generates simple vertical bars for visual aesthetic
    const bars = Array.from({ length: 15 }, (_, i) => {
      const height = 10 + Math.sin(i + dataSeed) * 20 + Math.cos(i * 1.5) * 12;
      return Math.max(5, Math.min(40, height));
    });

    return (
      <svg className="w-full h-12" viewBox="0 0 150 40" preserveAspectRatio="none">
        {bars.map((height, index) => (
          <rect
            key={index}
            x={index * 10}
            y={40 - height}
            width="6"
            height={height}
            className={color}
            rx="1"
          />
        ))}
      </svg>
    );
  };

  return (
    <div className="flex flex-col gap-6 select-none max-w-[1600px] mx-auto w-full pb-10 text-slate-700">
      
      {/* Production Warning Banner */}
      <div 
        id="production-db-warning-banner"
        className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-3 text-slate-700"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 bg-amber-100 border border-amber-200 text-amber-800 rounded-md shrink-0 mt-0.5">
            <DataBaseIcon size={16} />
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-xs text-amber-850 font-display">
              คำเตือนและคำชี้แจงด้านระบบความปลอดภัยและสถาปัตยกรรม (Architecture Info)
            </span>
            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed font-sans">
              เวอร์ชันปัจจุบันเป็นโมเดลจำลองการแยกข้อมูลเฉพาะบัญชี (Local DB Isolation Sandbox) ระบบจะแยกบันทึกสถิติ บันทึก Proxy คีย์ และรายชื่ออีเมลของแต่ละโปรไฟล์แยกจากกันโดยเด็ดขาด 
              <strong className="text-amber-800 font-semibold"> เมื่อนำระบบนี้ไปเปิดให้บริการจริงในระดับ Production:</strong> ท่านต้องเชื่อมต่อแอปพลิเคชันเข้ากับฐานข้อมูลที่เป็นรูปธรรม (เช่น PostgreSQL หรือ Firebase) และสร้างระบบ Middleware สำหรับกรองสิทธิ์ API เพื่อไม่ให้ข้อมูลรั่วไหลข้ามลูกค้ากัน
            </p>
          </div>
        </div>
        <div className="shrink-0 flex items-center gap-2">
          <span className="text-[10px] bg-amber-100 border border-amber-200 text-amber-800 font-semibold px-2.5 py-1 rounded font-mono">
            MODEL STAGE
          </span>
        </div>
      </div>

      {/* Top Row: Stats Section Container */}
      <div 
        id="stats-section-container"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {/* Card 1: ลงทะเบียนทั้งหมด */}
        <div className="bg-white border border-slate-200 p-4 rounded-lg flex flex-col justify-between h-[125px] shadow-sm">
          <div>
            <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
              ลงทะเบียนทั้งหมด
              <Tooltip content="จำนวนคำขอสมัครอีเมลทั้งหมดที่ประมวลผลสำเร็จและล้มเหลว">
                <HelpCircleIcon size={12} className="text-slate-400 hover:text-slate-500" />
              </Tooltip>
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-display text-slate-900">
                {(currentUser.registeredCount + simulationSuccessCount + simulationFailCount).toLocaleString()}
              </span>
              <span className="text-[10px] text-emerald-600 font-semibold font-sans">
                + {342 + simulationSuccessCount} วันนี้
              </span>
            </div>
          </div>
          <div className="mt-2">
            {renderMiniChart('fill-slate-200', 3)}
          </div>
        </div>

        {/* Card 2: สำเร็จ */}
        <div className="bg-white border border-slate-200 p-4 rounded-lg flex flex-col justify-between h-[125px] shadow-sm">
          <div>
            <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
              สำเร็จ
              <Tooltip content="จำนวนบัญชีอีเมลที่ระบบกรอกและยืนยันข้อมูลเสร็จสมบูรณ์">
                <HelpCircleIcon size={12} className="text-slate-400 hover:text-slate-500" />
              </Tooltip>
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-display text-slate-900">
                {(currentUser.successCount + simulationSuccessCount).toLocaleString()}
              </span>
              <span className="text-[10px] text-indigo-650 font-semibold font-sans">
                + {(((currentUser.successCount + simulationSuccessCount) / (currentUser.registeredCount + simulationSuccessCount + simulationFailCount || 1)) * 100).toFixed(1)}% อัตราสำเร็จ
              </span>
            </div>
          </div>
          <div className="mt-2">
            {renderMiniChart('fill-indigo-100', 7)}
          </div>
        </div>

        {/* Card 3: รอดำเนินการ */}
        <div className="bg-white border border-slate-200 p-4 rounded-lg flex flex-col justify-between h-[125px] shadow-sm">
          <div>
            <span className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
              รอดำเนินการ
              <Tooltip content="แผนงานที่อยู่ในคิวทำงานหรือรอส่ง API ตรวจสอบเพิ่มเติม">
                <HelpCircleIcon size={12} className="text-slate-400 hover:text-slate-500" />
              </Tooltip>
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-2xl font-bold font-display text-slate-900">
                {Math.max(0, currentUser.pendingCount - (simulationSuccessCount + simulationFailCount)).toLocaleString()}
              </span>
              <span className="text-[10px] text-slate-500 font-semibold font-sans font-mono">
                -58 จากเมื่อวาน
              </span>
            </div>
          </div>
          <div className="mt-2">
            {renderMiniChart('fill-amber-100', 11)}
          </div>
        </div>

        {/* Card 4: Progress Indicator */}
        <div className="bg-white border border-slate-200 p-4 rounded-lg flex flex-col justify-between h-[125px] shadow-sm">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>ความคืบหน้า</span>
              <span className="text-slate-900 font-bold font-display">{isRunning ? `${simulationProgress}%` : '100%'}</span>
            </div>
            {/* Progress Bar Container */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-2 border border-slate-200">
              <div 
                className="bg-indigo-600 h-full transition-all duration-300"
                style={{ width: isRunning ? `${simulationProgress}%` : '100%' }}
              />
            </div>
            <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500 font-mono">
              <span>ดำเนินการแล้ว {isRunning ? `${simulationSuccessCount + simulationFailCount} / ${simulationTotalCount}` : `${records.length} / ${records.length}`} รายการ</span>
              <span>เวลาคงเหลือ: {isRunning ? formatETA((simulationTotalCount - (simulationSuccessCount + simulationFailCount)) * 72) : '0 นาที'}</span>
            </div>
          </div>

          {/* 3 mini stats boxes */}
          <div className="grid grid-cols-3 gap-1 text-center mt-1 pt-1 border-t border-slate-100">
            <div>
              <p className="text-indigo-600 font-bold text-xs font-display">{isRunning ? simulationSuccessCount : records.filter(r => r.status === 'สำเร็จ').length}</p>
              <p className="text-[8px] text-slate-400 font-sans">สำเร็จ</p>
            </div>
            <div>
              <p className="text-rose-600 font-bold text-xs font-display">{isRunning ? simulationFailCount : records.filter(r => r.status === 'ล้มเหลว').length}</p>
              <p className="text-[8px] text-slate-400 font-sans">ล้มเหลว</p>
            </div>
            <div>
              <p className="text-slate-500 font-bold text-xs font-display">{isRunning ? simulationPendingCount : 0}</p>
              <p className="text-[8px] text-slate-400 font-sans">รอคิว</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Performance Log Analysis & Optimization Widget */}
      <AiPerformanceSummaryWidget 
        logs={logs} 
        config={config} 
        onChangeConfig={onChangeConfig} 
        stats={{ 
          total: simulationTotalCount || records.length, 
          success: simulationSuccessCount || records.filter(r => r.status === 'สำเร็จ').length, 
          fail: simulationFailCount || records.filter(r => r.status === 'ล้มเหลว').length, 
          progress: simulationProgress 
        }} 
      />

      {/* Recharts Gateway Latency & Stability Metrics Panel */}
      <GatewayMetricsChart />

      {/* Row 2: Control, Options, Table */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        
        {/* Registration Control Card */}
        <div 
          id="registration-control-card"
          className="xl:col-span-4 bg-white border border-slate-200 p-5 rounded-lg flex flex-col gap-4 shadow-sm"
        >
          <div className="border-b border-slate-100 pb-2.5">
            <h3 className="font-semibold text-xs text-slate-800 uppercase tracking-wider font-display flex items-center gap-2">
              <SettingIcon size={14} className="text-indigo-600" />
              ควบคุมการลงทะเบียน
            </h3>
          </div>

          {/* Target Service Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-600 text-xs font-medium flex items-center gap-1.5">
              บริการเป้าหมาย
              <Tooltip content="เลือกแพลตฟอร์มอีเมลที่เซิร์ฟเวอร์ระบบอัตโนมัติจะยิงคำขอสมัครบัญชี">
                <HelpCircleIcon size={11} className="text-slate-400 hover:text-slate-600" />
              </Tooltip>
            </label>
            <Select
              value={config.targetService}
              onChange={(value) => onChangeConfig({ targetService: value as ServiceType })}
              options={[
                { label: 'Gmail (google.com)', value: 'Gmail (google.com)' },
                { label: 'Yahoo (yahoo.com)', value: 'Yahoo' },
                { label: 'Outlook (outlook.com)', value: 'Outlook' },
                { label: 'ProtonMail (proton.me)', value: 'ProtonMail' },
              ]}
              className="w-full"
            />
          </div>

          {/* Domain and Name Format */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-600 text-xs font-medium">โดเมนอีเมล</label>
              <Input
                value={config.domain}
                onChange={(value) => onChangeConfig({ domain: value })}
                placeholder="@gmail.com"
                className="w-full font-mono"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-600 text-xs font-medium">รูปแบบชื่อ</label>
              <Select
                value={config.nameFormat}
                onChange={(value) => onChangeConfig({ nameFormat: value as NameFormatType })}
                options={[
                  { label: 'สุ่ม (Random)', value: 'สุ่ม (Random)' },
                  { label: 'Eng + Number', value: 'ชื่อภาษาอังกฤษ+เลข' },
                  { label: 'Dict Word', value: 'ชื่อตามพจนานุกรม' },
                ]}
                className="w-full"
              />
            </div>
          </div>

          {/* Desired Count */}
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-600 text-xs font-medium flex items-center gap-1.5">
              จำนวนที่ต้องการ
              <Tooltip content="จำนวนบัญชีอีเมลทั้งหมดที่จะสมัครในรอบงานนี้">
                <HelpCircleIcon size={11} className="text-slate-400 hover:text-slate-600" />
              </Tooltip>
            </label>
            <InputNumber
              value={config.count}
              onChange={(value) => onChangeConfig({ count: Number(value) || 10 })}
              step={10}
              min={10}
              theme="row"
              className="w-full"
            />
          </div>

          {/* Speed Mode Selection (Locked to Natural Security Mode) */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-600 text-xs font-medium flex items-center gap-1.5">
              ความเร็วการทำงาน
              <Tooltip content="ระบบล็อคความเร็วปลอดภัยสูงเพื่อเลียนแบบมนุษย์และหลีกเลี่ยงการถูกจำกัดสิทธิ์">
                <HelpCircleIcon size={11} className="text-slate-400 hover:text-slate-600" />
              </Tooltip>
            </label>
            
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex flex-col gap-2">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold text-xs">
                <SecuredIcon size={14} className="text-emerald-600" />
                <span>โหมดปลอดภัยสูง (Natural Speed)</span>
              </div>
              <div className="text-[11px] text-slate-700 leading-relaxed font-medium">
                อัตราการสร้าง: <span className="text-indigo-600 font-bold">2 ชั่วโมง ต่อ 100 บัญชี</span>
              </div>
              <div className="text-[10px] text-slate-500 leading-relaxed font-sans">
                ระบบดำเนินการหน่วงเวลาสุ่มเฉลี่ย 72 วินาทีต่อเมล พร้อมสลับพิกัด Proxy IP อัตโนมัติในทุกๆ คิวงาน เพื่อป้องกันการตรวจสอบพฤติกรรมและการถูกบล็อกจากเซิร์ฟเวอร์ปลายทาง
              </div>
            </div>
          </div>

          {/* Start, Stop, Reset Controls */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            <Button
              theme="primary"
              onClick={onStartSimulation}
              disabled={isRunning}
              icon={<PlayIcon size={16} fill="currentColor" />}
              className="w-full"
            >
              เริ่ม
            </Button>
            <Button
              theme="default"
              onClick={onStopSimulation}
              disabled={!isRunning}
              icon={<StopIcon size={16} fill="currentColor" />}
              className="w-full"
            >
              หยุด
            </Button>
            <Button
              theme="default"
              onClick={onResetSimulation}
              icon={<RefreshIcon size={16} />}
              className="w-full"
            >
              รีเซ็ต
            </Button>
          </div>

        </div>

        {/* Advanced Options Card */}
        <div 
          id="advanced-options-card"
          className="xl:col-span-4 bg-white border border-slate-200 p-5 rounded-lg flex flex-col gap-4 shadow-sm"
        >
          <div className="border-b border-slate-100 pb-2.5">
            <h3 className="font-semibold text-xs text-slate-800 uppercase tracking-wider font-display flex items-center gap-2">
              <SecuredIcon size={14} className="text-indigo-600" />
              ตัวเลือกขั้นสูง
            </h3>
          </div>

          {/* Toggles */}
          <div className="flex flex-col gap-3">
            {/* Toggle 1 */}
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-800">ใช้ Proxy อัตโนมัติ</span>
                <span className="text-[10px] text-slate-500 mt-0.5">หมุนเวียน IP ทุกการทำรายการเพื่อหลีกเลี่ยงการถูกแบน</span>
              </div>
              <Switch
                value={config.useProxy}
                onChange={(value) => onChangeConfig({ useProxy: value as boolean })}
              />
            </div>

            {/* Toggle 2 */}
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-800">Captcha Solver (2Captcha)</span>
                <span className="text-[10px] text-slate-500 mt-0.5">แก้ reCAPTCHA และ hCaptcha บนฟอร์มสมัครให้อัตโนมัติ</span>
              </div>
              <Switch
                value={config.captchaSolver}
                onChange={(value) => onChangeConfig({ captchaSolver: value as boolean })}
              />
            </div>

            {/* Toggle 3 */}
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-800">บันทึกรหัสผ่านอัตโนมัติ</span>
                <span className="text-[10px] text-slate-500 mt-0.5">เก็บในระบบฐานข้อมูลแยกส่วนและเข้ารหัสความลับ</span>
              </div>
              <Switch
                value={config.savePassword}
                onChange={(value) => onChangeConfig({ savePassword: value as boolean })}
              />
            </div>

            {/* Toggle 4 */}
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-800">ยืนยัน SMS</span>
                <span className="text-[10px] text-slate-500 mt-0.5">ใช้ Virtual Number API สุ่มเบอร์โทรรับ OTP ยืนยันเมล</span>
              </div>
              <Switch
                value={config.smsVerification}
                onChange={(value) => onChangeConfig({ smsVerification: value as boolean })}
              />
            </div>

            {/* Toggle 5 */}
            <div className="flex items-center justify-between py-1">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-800">ส่งออกอัตโนมัติเมื่อเสร็จ</span>
                <span className="text-[10px] text-slate-500 mt-0.5">ดาวน์โหลดไฟล์ CSV ทันทีที่การลงทะเบียนครบตามจำนวน</span>
              </div>
              <Switch
                value={config.autoExport}
                onChange={(value) => onChangeConfig({ autoExport: value as boolean })}
              />
            </div>

            {/* Toggle 6: Browser Notifications */}
            <div className="flex items-center justify-between py-2 border-t border-slate-100 mt-1">
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-800">การแจ้งเตือนเบราว์เซอร์</span>
                <span className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-sans">ส่งแจ้งเตือนระดับระบบ (Browser Notification) เมื่อเสร็จสิ้นหรือเกิดข้อผิดพลาดร้ายแรง</span>
                {notificationPermission !== 'granted' ? (
                  <button
                    type="button"
                    onClick={onRequestNotificationPermission}
                    className="text-[9px] text-indigo-650 hover:text-indigo-800 font-semibold text-left mt-1 underline cursor-pointer font-sans"
                  >
                    คลิกขอสิทธิ์แจ้งเตือนบนเบราว์เซอร์
                  </button>
                ) : (
                  <span className="text-[9px] text-emerald-600 font-semibold mt-1 font-sans">สิทธิ์การแจ้งเตือนพร้อมใช้งาน</span>
                )}
              </div>
              <Switch
                value={config.browserNotification}
                onChange={(value) => onChangeConfig({ browserNotification: value as boolean })}
              />
            </div>
          </div>

          {/* Proxy List text area */}
          <div className="flex flex-col gap-1.5 mt-1">
            <label className="text-slate-600 text-xs font-medium">Proxy List (จากไฟล์หรือระบุเอง)</label>
            <Textarea
              value={proxyInput}
              onChange={(value) => setProxyInput(value)}
              placeholder="192.168.1.1:8080:user:pass&#10;10.0.0.1:3128&#10;..."
              className="w-full font-mono"
            />
            <Button
              theme="default"
              onClick={handleLoadProxyClick}
              className="w-full mt-1"
            >
              โหลด Proxy
            </Button>
          </div>
        </div>

        {/* Recent Registrations Table */}
        <div 
          id="recent-registrations-table"
          className="xl:col-span-4 bg-white border border-slate-200 rounded-lg flex flex-col justify-between h-[518px] overflow-hidden shadow-sm"
        >
          <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-2 bg-white shrink-0">
            <h3 className="font-semibold text-xs text-slate-800 uppercase tracking-wider font-display">
              รายการสมัครอีเมลล่าสุด
            </h3>
            <Button
              theme="default"
              onClick={onExportData}
              icon={<DownloadIcon size={14} />}
            >
              Export
            </Button>
          </div>

          {/* Search bar inside Table layout */}
          <div className="px-4 py-2 border-b border-slate-150 bg-white flex items-center shrink-0">
            <div className="relative w-full">
              <Input
                placeholder="ค้นหาอีเมลในตารางล่าสุด..."
                value={searchTerm}
                onChange={(value) => {
                  setSearchTerm(value);
                  setCurrentPage(1);
                }}
                prefixIcon={<SearchIcon size={16} />}
                className="w-full"
              />
            </div>
          </div>

          {/* Table Area */}
          <div className="flex-1 overflow-y-auto bg-white">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200 text-[10px] uppercase">
                  <th className="py-2.5 px-3 text-center w-8">#</th>
                  <th className="py-2.5 px-2">อีเมล</th>
                  <th className="py-2.5 px-2">รหัสผ่าน</th>
                  <th className="py-2.5 px-2">บริการ</th>
                  <th className="py-2.5 px-2 text-center w-16">สถานะ</th>
                  <th className="py-2.5 px-2 text-center w-16">เวลา</th>
                  <th className="py-2.5 px-2 text-center w-10">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedRecords.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-10 text-slate-400 font-medium font-sans">
                      ไม่พบประวัติการลงทะเบียนของกลุ่มบัญชีนี้
                    </td>
                  </tr>
                ) : (
                  paginatedRecords.map((record, index) => {
                    const rowNumber = (currentPage - 1) * itemsPerPage + index + 1;
                    return (
                      <tr key={record.id} className="hover:bg-slate-50 transition-all font-mono text-slate-700">
                        <td className="py-2 px-3 text-center text-slate-400">{rowNumber}</td>
                        <td className="py-2 px-2 text-slate-800 truncate max-w-[120px] font-sans" title={record.email}>
                          {record.email}
                        </td>
                        <td className="py-2 px-2 text-slate-400 tracking-widest">{record.passwordMasked}</td>
                        <td className="py-2 px-2 text-slate-500 font-sans">{record.service}</td>
                        <td className="py-2 px-2 text-center">
                          <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-semibold font-sans ${
                            record.status === 'สำเร็จ' 
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                              : record.status === 'ล้มเหลว' 
                              ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                              : 'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}>
                            {record.status}
                          </span>
                        </td>
                        <td className="py-2 px-2 text-center text-slate-400 text-[10px]">{record.time}</td>
                        <td className="py-2 px-2 text-center">
                          <button
                            onClick={() => onDeleteRecord(record.id)}
                            className="p-1 hover:bg-slate-100 text-slate-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                            title="ลบรายการ"
                          >
                            <DeleteIcon size={12} />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Table Pagination Footer */}
          <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-[11px] text-slate-500 shrink-0 select-none font-sans">
            <Pagination
              total={filteredRecords.length}
              pageSize={itemsPerPage}
              current={currentPage}
              onChange={(pageInfo) => setCurrentPage(pageInfo.current)}
              showPageSize={false}
              showJumper={false}
              className="w-full"
            />
          </div>
        </div>

      </div>

      {/* Row 3: Live System Log Console */}
      <div 
        id="system-log-terminal"
        className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col h-[280px] shadow-sm"
      >
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-white shrink-0">
          <h3 className="font-semibold text-xs text-slate-800 uppercase tracking-wider font-display flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-600" />
            System Log Console
          </h3>
          <Button
            theme="default"
            variant="outline"
            onClick={onClearLogs}
            size="small"
          >
            ล้าง Console
          </Button>
        </div>

        {/* Real-time monospace logs container */}
        <div className="flex-1 bg-slate-50 p-4 font-mono text-xs overflow-y-auto leading-relaxed flex flex-col gap-1 select-text selection:bg-indigo-100 border-t border-slate-200">
          {logs.length === 0 ? (
            <div className="text-slate-400 text-center py-10 font-sans">
              ไม่มีบันทึกเหตุการณ์ประวัติ Log สำหรับเซสชันปัจจุบัน
            </div>
          ) : (
            logs.map((log) => {
              let logColorClass = 'text-slate-600';
              if (log.type === 'success') logColorClass = 'text-emerald-700 font-medium';
              else if (log.type === 'error') logColorClass = 'text-rose-700 font-medium';
              else if (log.type === 'warning') logColorClass = 'text-amber-700 font-medium';
              
              return (
                <div key={log.id} className="flex gap-2">
                  <span className="text-slate-400">[{log.timestamp}]</span>
                  <span className={logColorClass}>{log.message}</span>
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
}
