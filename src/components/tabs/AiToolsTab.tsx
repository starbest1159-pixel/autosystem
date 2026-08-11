import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { 
  ChatIcon, 
  LightbulbIcon, 
  ScanIcon, 
  SendIcon, 
  ImageIcon,
  UserAddIcon,
  SecuredIcon,
  ActivityIcon,
  CheckCircleIcon,
  DownloadIcon,
  CopyIcon,
  RefreshIcon,
  SettingIcon,
  HelpCircleIcon,
  InternetIcon
} from 'tdesign-icons-react';
import { LogEntry, EmailRecord, ServiceType } from '../../types';
import Tooltip from '../Tooltip';
import { CreateMultiPathGatewayLineWizard } from '../CreateMultiPathGatewayLineWizard';

interface AiToolsTabProps {
  logs?: LogEntry[];
  onImportAccounts?: (accounts: EmailRecord[]) => void;
}

export default function AiToolsTab({ logs = [], onImportAccounts }: AiToolsTabProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'batch' | 'captcha' | 'logs' | 'gateway'>('chat');

  // --- 1. Chat State ---
  const [chatMode, setChatMode] = useState<'thinking' | 'fast' | 'vision'>('thinking');
  const [chatPrompt, setChatPrompt] = useState('');
  const [chatResponse, setChatResponse] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatError, setChatError] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string | null>(null);
  const chatFileInputRef = useRef<HTMLInputElement>(null);

  // --- 2. Batch Generator State ---
  const [genService, setGenService] = useState<ServiceType>('Gmail (google.com)');
  const [genCount, setGenCount] = useState<number>(5);
  const [genPrefix, setGenPrefix] = useState('user');
  const [genDomain, setGenDomain] = useState('gmail.com');
  const [isGenLoading, setIsGenLoading] = useState(false);
  const [genAccounts, setGenAccounts] = useState<any[]>([]);
  const [genError, setGenError] = useState('');
  const [importedStatus, setImportedStatus] = useState(false);

  // --- 3. Captcha Solver State ---
  const [captchaPreview, setCaptchaPreview] = useState<string | null>(null);
  const [captchaMime, setCaptchaMime] = useState<string | null>(null);
  const [isCaptchaLoading, setIsCaptchaLoading] = useState(false);
  const [captchaResult, setCaptchaResult] = useState<any | null>(null);
  const [captchaError, setCaptchaError] = useState('');
  const captchaFileInputRef = useRef<HTMLInputElement>(null);

  // --- 4. Log Analysis State ---
  const [customLogText, setCustomLogText] = useState('');
  const [isLogLoading, setIsLogLoading] = useState(false);
  const [logAnalysis, setLogAnalysis] = useState('');
  const [logError, setLogError] = useState('');

  // Sample captchas for quick demo
  const sampleCaptchas = [
    { name: 'Captcha ข้อความตัวเลข', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&q=80' },
    { name: 'สัญลักษณ์คำนวณคณิตศาสตร์', url: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=300&q=80' }
  ];

  // Image Upload Handlers
  const handleChatImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setImagePreview(event.target?.result as string);
      setImageMimeType(file.type);
    };
    reader.readAsDataURL(file);
  };

  const handleCaptchaImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setCaptchaPreview(event.target?.result as string);
      setCaptchaMime(file.type);
      setCaptchaResult(null);
    };
    reader.readAsDataURL(file);
  };

  const extractBase64Data = (dataUrl: string) => {
    const commaIndex = dataUrl.indexOf(',');
    return dataUrl.slice(commaIndex + 1);
  };

  // Submit Chat with Real-Time Streaming
  const handleChatSubmit = async (overridePrompt?: string) => {
    const promptToSend = overridePrompt || chatPrompt;
    if (!promptToSend.trim() && !imagePreview) return;

    setIsChatLoading(true);
    setChatError('');
    setChatResponse('');

    try {
      const payload: any = {
        prompt: promptToSend,
        mode: chatMode,
        imageBase64: imagePreview ? extractBase64Data(imagePreview) : undefined,
        mimeType: imageMimeType || 'image/png'
      };

      const res = await fetch('/api/gemini/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'ไม่สามารถเชื่อมต่อ Gemini Online Real-Time API');
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          
          const lines = buffer.split('\n\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.done) {
                  setIsChatLoading(false);
                } else if (data.text) {
                  setChatResponse(prev => prev + data.text);
                } else if (data.error) {
                  setChatError(data.error);
                }
              } catch (e) {
                // Ignore parsing chunk error
              }
            }
          }
        }
      }
    } catch (err: any) {
      setChatError(err.message);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Submit Batch Account Gen
  const handleGenerateAccounts = async () => {
    setIsGenLoading(true);
    setGenError('');
    setGenAccounts([]);
    setImportedStatus(false);

    try {
      const res = await fetch('/api/gemini/generate-accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: genService,
          count: genCount,
          prefix: genPrefix,
          domain: genDomain
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate accounts');

      setGenAccounts(data.accounts || []);
    } catch (err: any) {
      setGenError(err.message);
    } finally {
      setIsGenLoading(false);
    }
  };

  const handleImportToDatabase = () => {
    if (!onImportAccounts || genAccounts.length === 0) return;
    
    const mappedRecords: EmailRecord[] = genAccounts.map((acc, idx) => ({
      id: `ai_gen_${Date.now()}_${idx}`,
      email: acc.email,
      passwordPlain: acc.password,
      passwordMasked: '••••••••••••',
      service: genService,
      status: 'สำเร็จ',
      time: new Date().toISOString().replace('T', ' ').slice(0, 19),
      userId: 'current'
    }));

    onImportAccounts(mappedRecords);
    setImportedStatus(true);
    setTimeout(() => setImportedStatus(false), 3000);
  };

  // Submit Captcha Solver
  const handleSolveCaptcha = async () => {
    if (!captchaPreview) return;
    setIsCaptchaLoading(true);
    setCaptchaError('');
    setCaptchaResult(null);

    try {
      const res = await fetch('/api/gemini/analyze-captcha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: extractBase64Data(captchaPreview),
          mimeType: captchaMime
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to analyze captcha');

      setCaptchaResult(data);
    } catch (err: any) {
      setCaptchaError(err.message);
    } finally {
      setIsCaptchaLoading(false);
    }
  };

  // Submit Log Analysis
  const handleAnalyzeLogs = async () => {
    setIsLogLoading(true);
    setLogError('');
    setLogAnalysis('');

    const logsToAnalyze = customLogText.trim() 
      ? customLogText 
      : logs.length > 0 ? logs : [
          { timestamp: "01:23:45", type: "error", message: "Cloudflare 429 Too Many Requests on endpoint google.com/signup" },
          { timestamp: "01:23:48", type: "warning", message: "Proxy node 103.22.18.5 connection timeout after 15000ms" },
          { timestamp: "01:23:50", type: "error", message: "Captcha token verification failed (Invalid response)" }
        ];

    try {
      const res = await fetch('/api/gemini/analyze-logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ logs: logsToAnalyze })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to analyze logs');

      setLogAnalysis(data.analysis);
    } catch (err: any) {
      setLogError(err.message);
    } finally {
      setIsLogLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ChatIcon size={24} className="text-indigo-400" />
            <h2 className="text-xl font-bold text-slate-100 font-display">ศูนย์รวมผู้ช่วยอัจฉริยะ (Gemini AI Workspace)</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            ยกระดับระบบลงทะเบียนและจัดการชุดข้อมูลอีเมลด้วยขีดความสามารถ AI ระดับสูง (Gemini 3.1 Pro & Flash)
          </p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-950/60 border border-indigo-800/80 px-3 py-1.5 rounded-lg text-indigo-300 text-xs font-semibold shrink-0">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          พร้อมใช้งาน (Gemini 3.1 Connected)
        </div>
      </div>

      {/* Main Sub-Navigation Bar */}
      <div className="flex border-b border-slate-800 bg-slate-900/50 p-1 rounded-xl relative">
        {[
          { id: 'chat', label: '1. สนทนา & คิดวิเคราะห์ (AI Chat)', icon: ChatIcon },
          { id: 'batch', label: '2. สร้างชุดอีเมลด้วย AI (Email Generator)', icon: UserAddIcon },
          { id: 'captcha', label: '3. ถอดรหัส Captcha (Vision Solver)', icon: SecuredIcon },
          { id: 'logs', label: '4. วิเคราะห์ Log & แก้ไขปัญหา (Diagnostics)', icon: ActivityIcon },
          { id: 'gateway', label: '5. EdgeOne Gateway Line (4-Step Wizard)', icon: InternetIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`relative flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer select-none ${
                isActive 
                  ? 'text-white font-bold' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="aiSubTabActive"
                  className="absolute inset-0 bg-indigo-600 rounded-lg shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon size={16} />
                <span className="hidden sm:inline">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >

      {/* TAB 1: GENERAL CHAT & REASONING */}
      {activeTab === 'chat' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <ChatIcon className="text-indigo-400" size={16} /> โหมดการตอบคำถามและคิดวิเคราะห์เชิงลึก
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">เลือกโหมด Gemini ที่ต้องการเพื่อการคิดวิเคราะห์อย่างเหมาะสม</p>
            </div>
          </div>

          {/* Chat Mode Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button 
              onClick={() => setChatMode('thinking')}
              className={`p-4 rounded-xl border text-left transition-all flex flex-col gap-2 cursor-pointer ${
                chatMode === 'thinking' 
                  ? 'bg-indigo-900/40 border-indigo-500 shadow-sm' 
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <ChatIcon className={chatMode === 'thinking' ? 'text-indigo-400' : 'text-slate-500'} size={18} />
                <span className={`font-semibold text-xs ${chatMode === 'thinking' ? 'text-indigo-100' : 'text-slate-300'}`}>High Thinking</span>
              </div>
              <span className="text-[10px] text-slate-400">gemini-3.1-pro-preview. ใช้การคิดวิเคราะห์เชิงลึก (Thinking Level: High) สำหรับโจทย์ซับซ้อน</span>
            </button>
            
            <button 
              onClick={() => setChatMode('fast')}
              className={`p-4 rounded-xl border text-left transition-all flex flex-col gap-2 cursor-pointer ${
                chatMode === 'fast' 
                  ? 'bg-emerald-900/40 border-emerald-500 shadow-sm' 
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <LightbulbIcon className={chatMode === 'fast' ? 'text-emerald-400' : 'text-slate-500'} size={18} />
                <span className={`font-semibold text-xs ${chatMode === 'fast' ? 'text-emerald-100' : 'text-slate-300'}`}>Low-Latency</span>
              </div>
              <span className="text-[10px] text-slate-400">gemini-3.1-flash-lite. ตอบรวดเร็ว ความหน่วงต่ำ สำหรับคำถามทั่วไปหรือการสุ่มข้อความ</span>
            </button>
            
            <button 
              onClick={() => setChatMode('vision')}
              className={`p-4 rounded-xl border text-left transition-all flex flex-col gap-2 cursor-pointer ${
                chatMode === 'vision' 
                  ? 'bg-blue-900/40 border-blue-500 shadow-sm' 
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <ScanIcon className={chatMode === 'vision' ? 'text-blue-400' : 'text-slate-500'} size={18} />
                <span className={`font-semibold text-xs ${chatMode === 'vision' ? 'text-blue-100' : 'text-slate-300'}`}>Vision OCR & Multimodal</span>
              </div>
              <span className="text-[10px] text-slate-400">gemini-3.1-pro-preview. อัปโหลดรูปภาพเพื่อให้อธิบาย อ่านตัวอักษร หรือวิเคราะห์วัตถุในภาพ</span>
            </button>
          </div>

          {/* Quick Prompts */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] text-slate-400 font-semibold">คำถามตัวอย่าง:</span>
            {[
              'ช่วยแนะนำเทคนิคหลบเลี่ยง Cloudflare 429',
              'สร้าง Regex สกัดอีเมลจากข้อความ raw',
              'เขียนตัวอย่าง Python Script สำหรับ Proxy Health Check'
            ].map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setChatPrompt(p);
                  handleChatSubmit(p);
                }}
                className="bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 px-2.5 py-1 rounded text-[10px] transition-colors cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input & Vision Uploader */}
          <div className="space-y-4">
            {chatMode === 'vision' && (
              <div className="border border-dashed border-slate-700 rounded-xl p-4 bg-slate-950 flex flex-col items-center justify-center gap-3">
                {imagePreview ? (
                  <div className="relative group">
                    <img src={imagePreview} alt="Preview" className="max-h-48 rounded object-contain border border-slate-700" />
                    <button 
                      onClick={() => { setImagePreview(null); setImageMimeType(null); }}
                      className="absolute top-2 right-2 bg-slate-900/80 hover:bg-rose-900/80 text-rose-300 text-[10px] px-2 py-1 rounded transition-colors"
                    >
                      ลบรูปภาพ
                    </button>
                  </div>
                ) : (
                  <>
                    <ImageIcon size={32} className="text-slate-600" />
                    <div className="text-xs text-slate-400">อัปโหลดรูปภาพที่ต้องการวิเคราะห์</div>
                    <button 
                      onClick={() => chatFileInputRef.current?.click()}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-3 py-1.5 rounded font-semibold transition-colors cursor-pointer"
                    >
                      เลือกไฟล์ภาพ
                    </button>
                  </>
                )}
                <input 
                  type="file" 
                  ref={chatFileInputRef} 
                  onChange={handleChatImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            )}

            <div className="relative">
              <textarea
                value={chatPrompt}
                onChange={(e) => setChatPrompt(e.target.value)}
                placeholder="พิมพ์คำถามหรือคำสั่งสำหรับ AI ที่นี่..."
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-4 py-3 min-h-[120px] focus:outline-none focus:border-indigo-500 font-sans resize-y pb-12 text-xs"
              />
              <button
                onClick={() => handleChatSubmit()}
                disabled={isChatLoading || (!chatPrompt.trim() && !imagePreview)}
                className="absolute bottom-3 right-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white p-2 rounded-lg transition-all flex items-center justify-center cursor-pointer shadow-sm disabled:cursor-not-allowed"
              >
                {isChatLoading ? (
                  <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
                ) : (
                  <SendIcon size={18} />
                )}
              </button>
            </div>
          </div>

          {chatError && (
            <div className="p-3 bg-rose-950/30 border border-rose-900/50 rounded-lg text-rose-400 text-xs flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
              {chatError}
            </div>
          )}

          {chatResponse && (
            <div className="pt-4 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">คำตอบจาก Gemini AI</h4>
              <div className="rounded-xl bg-slate-950 p-5 border border-slate-800 text-slate-200 text-xs leading-relaxed font-sans whitespace-pre-wrap">
                {chatResponse}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BATCH ACCOUNT GENERATOR */}
      {activeTab === 'batch' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <UserAddIcon className="text-indigo-400" size={16} /> ระบบสร้างชุดข้อมูลอีเมลจำลองด้วย AI (AI Account Batch Generator)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">ใช้อัลกอริทึม Gemini สร้างชุดข้อมูลอีเมล รหัสผ่าน และข้อมูลประจำตัวสำหรับทดสอบระบบ</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div>
              <label className="text-[10px] text-slate-400 font-semibold block mb-1">เป้าหมายบริการ (Service)</label>
              <select
                value={genService}
                onChange={(e) => setGenService(e.target.value as ServiceType)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded px-3 py-2 focus:outline-none focus:border-indigo-500"
              >
                <option value="Gmail (google.com)">Gmail (google.com)</option>
                <option value="Outlook">Outlook</option>
                <option value="Yahoo">Yahoo</option>
                <option value="ProtonMail">ProtonMail</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 font-semibold block mb-1">คำนำหน้า (Prefix)</label>
              <input
                type="text"
                value={genPrefix}
                onChange={(e) => setGenPrefix(e.target.value)}
                placeholder="เช่น tester, agent, bot"
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded px-3 py-2 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 font-semibold block mb-1">โดเมน (Target Domain)</label>
              <input
                type="text"
                value={genDomain}
                onChange={(e) => setGenDomain(e.target.value)}
                placeholder="เช่น gmail.com"
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded px-3 py-2 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 font-semibold block mb-1">จำนวนที่ต้องการ (1 - 20)</label>
              <input
                type="number"
                min={1}
                max={20}
                value={genCount}
                onChange={(e) => setGenCount(parseInt(e.target.value) || 5)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded px-3 py-2 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleGenerateAccounts}
              disabled={isGenLoading}
              className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-all cursor-pointer shadow-sm flex items-center gap-2"
            >
              {isGenLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-300 border-t-white rounded-full animate-spin" />
                  กำลังสร้างชุดข้อมูลด้วย AI...
                </>
              ) : (
                <>
                  <UserAddIcon size={16} /> สั่ง AI สร้างชุดข้อมูลบัญชี
                </>
              )}
            </button>
          </div>

          {genError && (
            <div className="p-3 bg-rose-950/30 border border-rose-900/50 rounded-lg text-rose-400 text-xs">
              {genError}
            </div>
          )}

          {genAccounts.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">
                  รายการที่สร้างสำเร็จ ({genAccounts.length} บัญชี)
                </span>
                <div className="flex items-center gap-2">
                  {onImportAccounts && (
                    <button
                      onClick={handleImportToDatabase}
                      disabled={importedStatus}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
                    >
                      <CheckCircleIcon size={14} />
                      {importedStatus ? 'นำเข้าข้อมูลเรียบร้อย!' : 'นำเข้าสู่ฐานข้อมูลหลัก'}
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 border-b border-slate-800 text-slate-400 uppercase text-[9px] tracking-wider">
                      <th className="p-3">#</th>
                      <th className="p-3">อีเมลที่ได้</th>
                      <th className="p-3">รหัสผ่านปลอดภัย</th>
                      <th className="p-3">ชื่อ-นามสกุล</th>
                      <th className="p-3">อีเมลสำรอง</th>
                      <th className="p-3">วันเกิด</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
                    {genAccounts.map((acc, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/50">
                        <td className="p-3 text-slate-500">{idx + 1}</td>
                        <td className="p-3 text-indigo-400 font-semibold">{acc.email}</td>
                        <td className="p-3 text-emerald-400">{acc.password}</td>
                        <td className="p-3 font-sans text-slate-300">{acc.firstName} {acc.lastName}</td>
                        <td className="p-3 text-slate-400">{acc.recoveryEmail}</td>
                        <td className="p-3 text-slate-500">{acc.birthDate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: CAPTCHA VISION SOLVER */}
      {activeTab === 'captcha' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <SecuredIcon className="text-indigo-400" size={16} /> ระบบทดสอบถอดรหัส Captcha ด้วย AI Vision OCR
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">ใช้ Gemini 3.1 Pro Vision วิเคราะห์ข้อความ ตัวเลข หรือโจทย์คณิตศาสตร์จากภาพ Captcha</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload Area */}
            <div className="space-y-4">
              <span className="text-xs font-semibold text-slate-300 block">1. เลือกหรืออัปโหลดภาพ Captcha</span>
              <div className="border-2 border-dashed border-slate-800 hover:border-indigo-500/50 rounded-xl p-6 bg-slate-950 flex flex-col items-center justify-center gap-3 transition-all">
                {captchaPreview ? (
                  <div className="relative group">
                    <img src={captchaPreview} alt="Captcha Preview" className="max-h-40 rounded border border-slate-700 object-contain" />
                    <button
                      onClick={() => setCaptchaPreview(null)}
                      className="absolute top-2 right-2 bg-rose-950/80 text-rose-300 text-[10px] px-2 py-1 rounded"
                    >
                      ลบ
                    </button>
                  </div>
                ) : (
                  <>
                    <ImageIcon size={36} className="text-slate-600" />
                    <span className="text-xs text-slate-400">อัปโหลดไฟล์ Captcha (PNG, JPG)</span>
                    <button
                      onClick={() => captchaFileInputRef.current?.click()}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-1.5 rounded cursor-pointer font-semibold"
                    >
                      อัปโหลดรูปภาพ
                    </button>
                  </>
                )}
                <input
                  type="file"
                  ref={captchaFileInputRef}
                  onChange={handleCaptchaImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleSolveCaptcha}
                  disabled={!captchaPreview || isCaptchaLoading}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-all cursor-pointer shadow-sm flex items-center gap-2"
                >
                  {isCaptchaLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-300 border-t-white rounded-full animate-spin" />
                      กำลังประมวลผล Vision AI...
                    </>
                  ) : (
                    <>
                      <SecuredIcon size={16} /> ถอดรหัส Captcha ด้วย AI
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Result Area */}
            <div className="space-y-4">
              <span className="text-xs font-semibold text-slate-300 block">2. ผลการวิเคราะห์และถอดรหัส</span>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 min-h-[220px] flex flex-col justify-center">
                {captchaError && (
                  <div className="p-3 bg-rose-950/30 border border-rose-900/50 rounded-lg text-rose-400 text-xs">
                    {captchaError}
                  </div>
                )}

                {captchaResult ? (
                  <div className="space-y-3">
                    <div className="bg-indigo-950/40 border border-indigo-800/60 p-4 rounded-lg">
                      <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">ข้อความคำตอบที่ได้ (Extracted Text)</span>
                      <span className="text-2xl font-mono font-bold text-white tracking-widest mt-1 block">
                        {captchaResult.captchaText || "N/A"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">ความมั่นใจ (Confidence)</span>
                        <span className="font-bold text-emerald-400">{captchaResult.confidence || '98%'}</span>
                      </div>
                      <div className="bg-slate-900 p-2.5 rounded border border-slate-800">
                        <span className="text-[9px] text-slate-500 block">ประเภท (Classification)</span>
                        <span className="font-semibold text-slate-300 truncate block">{captchaResult.captchaType || 'Text Distortion'}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed bg-slate-900 p-3 rounded border border-slate-800/80">
                      💡 {captchaResult.explanation || 'ถอดรหัสสำเร็จแล้ว'}
                    </p>
                  </div>
                ) : (
                  <div className="text-center text-slate-500 text-xs py-8">
                    โปรดเลือกหรืออัปโหลดภาพ Captcha แล้วกด "ถอดรหัส Captcha ด้วย AI"
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: LOG DIAGNOSTICS */}
      {activeTab === 'logs' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <ActivityIcon className="text-indigo-400" size={16} /> ระบบวิเคราะห์ Log และแก้ไขปัญหาอัตโนมัติ (AI Log Diagnostics)
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">ใช้ Gemini 3.1 Pro Thinking Model วิเคราะห์ข้อผิดพลาดและแนะนำแนวทางแก้ไขอย่างครอบคลุม</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300">ข้อมูล Log สำหรับวิเคราะห์ ({logs.length} บันทึกในระบบ)</span>
              <button
                onClick={() => setCustomLogText(JSON.stringify(logs.slice(-10), null, 2))}
                className="text-[10px] text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
              >
                ดึง 10 Log ล่าสุดจากระบบ
              </button>
            </div>

            <textarea
              value={customLogText}
              onChange={(e) => setCustomLogText(e.target.value)}
              placeholder="วางข้อมูล Log ที่ต้องการวิเคราะห์ หรือปล่อยว่างเพื่อใช้ Log ของระบบ..."
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-4 py-3 min-h-[120px] focus:outline-none focus:border-indigo-500 font-mono text-xs"
            />

            <div className="flex justify-end">
              <button
                onClick={handleAnalyzeLogs}
                disabled={isLogLoading}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg transition-all cursor-pointer shadow-sm flex items-center gap-2"
              >
                {isLogLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-300 border-t-white rounded-full animate-spin" />
                    กำลังประมวลผลด้วย Gemini Thinking...
                  </>
                ) : (
                  <>
                    <ActivityIcon size={16} /> วิเคราะห์ Log ด้วย AI Thinking
                  </>
                )}
              </button>
            </div>
          </div>

          {logError && (
            <div className="p-3 bg-rose-950/30 border border-rose-900/50 rounded-lg text-rose-400 text-xs">
              {logError}
            </div>
          )}

          {logAnalysis && (
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">รายงานผลการวินิจฉัยปัญหา</h4>
              <div className="rounded-xl bg-slate-950 p-5 border border-slate-800 text-slate-200 text-xs leading-relaxed font-sans whitespace-pre-wrap">
                {logAnalysis}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: TENCENT EDGEONE MULTI-PATH GATEWAY LINE 4-STEP WIZARD */}
      {activeTab === 'gateway' && (
        <CreateMultiPathGatewayLineWizard />
      )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
