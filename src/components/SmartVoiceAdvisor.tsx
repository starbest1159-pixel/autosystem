import React, { useState, useEffect, useRef } from 'react';
import { 
  SoundIcon, 
  SoundLowIcon, 
  PlayIcon, 
  StopIcon, 
  RefreshIcon, 
  ChatIcon, 
  Setting1Icon, 
  ActivityIcon, 
  SecuredIcon,
  CloseIcon,
  HelpCircleIcon,
  CheckCircleIcon,
  DesktopIcon
} from 'tdesign-icons-react';
import { LogEntry, RegisterTaskConfig } from '../types';

interface SmartVoiceAdvisorProps {
  logs: LogEntry[];
  config: RegisterTaskConfig;
  stats: {
    total: number;
    success: number;
    fail: number;
    progress: number;
  };
  activeTab: string;
  isRunning: boolean;
  isOpenExternal?: boolean;
  onCloseExternal?: () => void;
}

export function SmartVoiceAdvisor({
  logs,
  config,
  stats,
  activeTab,
  isRunning,
  isOpenExternal,
  onCloseExternal
}: SmartVoiceAdvisorProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [autoVoiceAnnounce, setAutoVoiceAnnounce] = useState<boolean>(true);
  const [speechRate, setSpeechRate] = useState<number>(1.0); // 0.8 to 1.5
  const [speechPitch, setSpeechPitch] = useState<number>(1.0);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  
  const [lastSpeechScript, setLastSpeechScript] = useState<string>(
    'ยินดีต้อนรับสู่ระบบ AutoMail Pro ครับ ผมคือ AI Voice Advisor คอยให้คำแนะนำและรายงานสถานะเป็นเสียงพูดบนคอมพิวเตอร์ครับ'
  );
  const [customQuestion, setCustomQuestion] = useState<string>('');
  const [speechHistory, setSpeechHistory] = useState<{ id: string; time: string; text: string; title: string }[]>([]);

  // Sync external open state if provided
  useEffect(() => {
    if (isOpenExternal !== undefined) {
      setIsOpen(isOpenExternal);
    }
  }, [isOpenExternal]);

  // Load browser Thai speech voices
  useEffect(() => {
    const updateVoices = () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const voices = window.speechSynthesis.getVoices();
        const thVoices = voices.filter(v => v.lang.includes('th') || v.lang.includes('TH'));
        const allVoices = thVoices.length > 0 ? thVoices : voices;
        setAvailableVoices(allVoices);
        if (allVoices.length > 0 && !selectedVoiceURI) {
          setSelectedVoiceURI(allVoices[0].voiceURI);
        }
      }
    };

    updateVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  // Speech Synthesis Speaker Function (Pure Voice Output)
  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert('เบราว์เซอร์ของคุณไม่รองรับ Web Speech Synthesis API');
      return;
    }

    if (isMuted) return;

    // Stop current speaking
    window.speechSynthesis.cancel();

    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speechRate;
    utterance.pitch = speechPitch;
    utterance.lang = 'th-TH';

    // Set custom voice if chosen
    if (selectedVoiceURI) {
      const voiceObj = availableVoices.find(v => v.voiceURI === selectedVoiceURI);
      if (voiceObj) utterance.voice = voiceObj;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Fetch AI Voice Advice script from Gemini endpoint, then immediately speak it aloud
  const fetchAndSpeakAdvice = async (userPrompt?: string, titleName = 'คำแนะนำวิเคราะห์ระบบ') => {
    setIsLoading(true);
    stopSpeaking();

    try {
      const response = await fetch('/api/gemini/smart-voice-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: userPrompt,
          context: {
            activeTab,
            isRunning,
            stats,
            config,
            logs: logs.slice(-10)
          }
        })
      });

      if (!response.ok) {
        throw new Error('ไม่สามารถดึงข้อมูลสคริปต์เสียง AI ได้');
      }

      const data = await response.json();
      const script = data.speechScript || 'ระบบประมวลผลเสร็จสิ้น ไม่พบข้อผิดพลาดครับ';

      setLastSpeechScript(script);
      setSpeechHistory(prev => [
        {
          id: Date.now().toString(),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: script,
          title: titleName
        },
        ...prev.slice(0, 9)
      ]);

      // Trigger Pure Voice Output!
      speakText(script);
    } catch (err) {
      console.error('Fetch voice advice error:', err);
      const fallbackScript = 'ขณะนี้การเชื่อมต่อระบบเสียงขัดข้องชั่วคราวครับ แต่ระบบยังคงทำงานได้ปกติครับ';
      setLastSpeechScript(fallbackScript);
      speakText(fallbackScript);
    } finally {
      setIsLoading(false);
    }
  };

  // Preset Prompts for instant Voice Advice
  const handlePresetVoiceAdvice = (type: 'overall' | 'gateway' | 'config' | 'logs') => {
    switch (type) {
      case 'overall':
        fetchAndSpeakAdvice('รายงานสรุปภาพรวมระบบและจำนวนบัญชีที่สำเร็จอย่างสั้นๆ', 'รายงานภาพรวมระบบ');
        break;
      case 'gateway':
        fetchAndSpeakAdvice('ตรวจสอบความเสถียรของ EdgeOne Gateway และ Proxy Latency พร้อมแนะนำคำพูดสั้นๆ', 'ตรวจสอบ Gateway & Proxy');
        break;
      case 'config':
        fetchAndSpeakAdvice('วิเคราะห์การตั้งค่าเธรดคู่ขนานและความหน่วง Delay ล่าสุด สรุปเป็นเสียงพูดแนะนำ', 'วิเคราะห์ค่า คอนฟิก');
        break;
      case 'logs':
        fetchAndSpeakAdvice('ตรวจสอบประวัติ Logs ล่าสุดว่ามี Error อะไรสำคัญที่ควรปรับแก้หรือไม่', 'วิเคราะห์ Error Logs');
        break;
    }
  };

  const handleCustomQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;
    const q = customQuestion.trim();
    setCustomQuestion('');
    fetchAndSpeakAdvice(q, `ถาม AI: "${q.length > 20 ? q.substring(0, 20) + '...' : q}"`);
  };

  const handleClose = () => {
    setIsOpen(false);
    if (onCloseExternal) onCloseExternal();
  };

  return (
    <>
      {/* 1. Floating Smart AI Voice Dock Trigger (Bottom-Right) */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        {/* Animated Speech Equalizer Waveform Indicator when speaking */}
        {isSpeaking && (
          <div className="bg-slate-900/90 border border-indigo-500/50 backdrop-blur-md text-white text-xs px-3 py-2 rounded-full shadow-lg flex items-center gap-2 animate-bounce">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
            <div className="flex items-end gap-0.5 h-4">
              <span className="w-1 bg-indigo-400 rounded-full animate-pulse h-full" />
              <span className="w-1 bg-purple-400 rounded-full animate-pulse h-2/3" />
              <span className="w-1 bg-emerald-400 rounded-full animate-pulse h-4/5" />
              <span className="w-1 bg-indigo-400 rounded-full animate-pulse h-1/2" />
            </div>
            <span className="text-[11px] font-semibold text-indigo-200">AI กำลังให้คำแนะนำแบบเสียง...</span>
          </div>
        )}

        {/* Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative p-3.5 rounded-full shadow-2xl transition-all cursor-pointer flex items-center justify-center group ${
            isOpen 
              ? 'bg-indigo-600 text-white ring-4 ring-indigo-400/30 scale-105' 
              : 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-indigo-300 border border-indigo-500/40 hover:border-indigo-400 hover:scale-105'
          }`}
          title="เปิด/ปิด ศูนย์ควบคุม AI ให้คำแนะนำแบบเสียง (Smart AI Voice Advisor)"
        >
          {/* Glowing background ring */}
          <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 opacity-30 group-hover:opacity-60 blur-xs transition-all pointer-events-none" />

          {isSpeaking ? (
            <SoundIcon size={22} className="relative z-10 text-indigo-300 animate-pulse" />
          ) : (
            <SoundLowIcon size={22} className="relative z-10 text-indigo-200" />
          )}

          <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full font-mono border border-slate-900 shadow-2xs">
            VOICE
          </span>
        </button>
      </div>

      {/* 2. Expanded Smart AI Voice Advisor Control Center Modal / Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3 sm:p-4 animate-fade-in">
          <div 
            className="bg-slate-900 border border-indigo-500/40 text-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border-b border-indigo-800/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-600/30 border border-indigo-400/40 text-indigo-300 rounded-xl relative">
                  <SoundIcon size={22} className={isSpeaking ? 'animate-bounce text-indigo-200' : ''} />
                  {isSpeaking && (
                    <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-indigo-100 uppercase tracking-wider font-display">
                      Smart AI Voice Advisor Center
                    </h3>
                    <span className="text-[10px] bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 font-mono font-semibold px-2 py-0.5 rounded">
                      Audio Output Only
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    ระบบผู้ช่วยเสียงอัจฉริยะ Gemini วิเคราะห์และรายงานด้วยเสียงพูดบน PC
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleClose}
                  className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <CloseIcon size={18} />
                </button>
              </div>
            </div>

            {/* Main Audio Spectrum & Live Voice Display */}
            <div className="p-5 space-y-4">
              {/* Visual Audio Frequency Equalizer Box */}
              <div className="bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 border border-indigo-500/30 rounded-xl p-4 flex flex-col items-center justify-center space-y-3 relative overflow-hidden">
                {/* Background glow */}
                <div className="absolute inset-0 bg-indigo-500/5 pointer-events-none" />

                <div className="flex items-center gap-1 h-12 my-1">
                  {[40, 75, 25, 90, 60, 100, 45, 80, 30, 95, 50, 85, 35, 70].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1.5 rounded-full transition-all duration-150 ${
                        isSpeaking 
                          ? 'bg-gradient-to-t from-indigo-500 via-purple-400 to-emerald-400 animate-pulse' 
                          : 'bg-slate-700/60'
                      }`}
                      style={{
                        height: isSpeaking ? `${Math.max(15, (h * (i % 2 === 0 ? 0.9 : 1.1)))}%` : '8px',
                        animationDelay: `${i * 0.08}s`
                      }}
                    />
                  ))}
                </div>

                {/* Speech Text Box */}
                <div className="w-full text-center space-y-1">
                  <p className="text-xs text-indigo-200 font-sans italic leading-relaxed px-3">
                    "{lastSpeechScript}"
                  </p>
                  <div className="flex items-center justify-center gap-2 pt-1 text-[10px] text-slate-400 font-mono">
                    <span>{isSpeaking ? 'กำลังอ่านเสียงพูดออกลำโพง...' : 'สแตนด์บายพร้อมเปล่งเสียง'}</span>
                    <span>•</span>
                    <span>Speed: {speechRate}x</span>
                  </div>
                </div>

                {/* Play / Replay / Stop Voice Controls */}
                <div className="flex items-center gap-2 pt-1">
                  {isSpeaking ? (
                    <button
                      onClick={stopSpeaking}
                      className="px-4 py-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <StopIcon size={16} />
                      <span>หยุดเสียงพูด (Stop Voice)</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => speakText(lastSpeechScript)}
                      disabled={isLoading}
                      className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <PlayIcon size={16} />
                      <span>อ่านออกเสียงซ้ำ (Replay Voice)</span>
                    </button>
                  )}

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`px-3 py-1.5 border rounded-lg text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                      isMuted 
                        ? 'bg-rose-950/60 border-rose-800 text-rose-300' 
                        : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    {isMuted ? <SoundLowIcon size={16} /> : <SoundIcon size={16} />}
                    <span>{isMuted ? 'ปิดเสียงอยู่ (Muted)' : 'เปิดเสียง (Voice Active)'}</span>
                  </button>
                </div>
              </div>

              {/* Quick Preset Prompts for Immediate Voice Generation */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-300 block">
                  คลิกเพื่อสั่งให้ AI วิเคราะห์และรายงานเป็น "เสียงพูด" ทันที:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handlePresetVoiceAdvice('overall')}
                    disabled={isLoading}
                    className="p-2.5 bg-slate-800/80 hover:bg-indigo-900/40 border border-slate-700/80 hover:border-indigo-500/50 rounded-lg text-left text-xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <ActivityIcon size={16} className="text-indigo-400 shrink-0" />
                    <div>
                      <div className="font-semibold text-slate-200">รายงานสรุปภาพรวม</div>
                      <div className="text-[10px] text-slate-400">พูดรายงานผลสำเร็จรวม</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handlePresetVoiceAdvice('gateway')}
                    disabled={isLoading}
                    className="p-2.5 bg-slate-800/80 hover:bg-indigo-900/40 border border-slate-700/80 hover:border-indigo-500/50 rounded-lg text-left text-xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <SecuredIcon size={16} className="text-emerald-400 shrink-0" />
                    <div>
                      <div className="font-semibold text-slate-200">ตรวจสอบ Gateway & Proxy</div>
                      <div className="text-[10px] text-slate-400">พูดวิเคราะห์สายส่งสัญญาณ</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handlePresetVoiceAdvice('config')}
                    disabled={isLoading}
                    className="p-2.5 bg-slate-800/80 hover:bg-indigo-900/40 border border-slate-700/80 hover:border-indigo-500/50 rounded-lg text-left text-xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Setting1Icon size={16} className="text-purple-400 shrink-0" />
                    <div>
                      <div className="font-semibold text-slate-200">วิเคราะห์ค่า คอนฟิก</div>
                      <div className="text-[10px] text-slate-400">พูดแนะนำการปรับ Threads/Delay</div>
                    </div>
                  </button>

                  <button
                    onClick={() => handlePresetVoiceAdvice('logs')}
                    disabled={isLoading}
                    className="p-2.5 bg-slate-800/80 hover:bg-indigo-900/40 border border-slate-700/80 hover:border-indigo-500/50 rounded-lg text-left text-xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <ChatIcon size={16} className="text-amber-400 shrink-0" />
                    <div>
                      <div className="font-semibold text-slate-200">วิเคราะห์ Error Logs</div>
                      <div className="text-[10px] text-slate-400">พูดสรุปข้อผิดพลาดล่าสุด</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Custom Ask AI Question Form */}
              <form onSubmit={handleCustomQuestionSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                  placeholder="พิมพ์คำถามหรือหัวข้อที่ต้องการให้ AI ตอบเป็นเสียงพูด..."
                  className="w-full bg-slate-950 border border-slate-700 text-xs text-white rounded-lg px-3 py-2 focus:outline-hidden focus:border-indigo-500 font-sans"
                />
                <button
                  type="submit"
                  disabled={isLoading || !customQuestion.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white text-xs font-semibold rounded-lg shadow-sm shrink-0 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshIcon size={14} className={isLoading ? 'animate-spin' : ''} />
                  <span>สั่ง AI ตอบเป็นเสียง</span>
                </button>
              </form>

              {/* Voice Sound Settings & Pitch controls */}
              <div className="bg-slate-950/60 border border-slate-800 p-3 rounded-lg grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {/* Speech Rate Selection */}
                <div>
                  <label className="text-slate-400 text-[11px] font-medium block mb-1">
                    ความเร็วเสียงพูด (Speech Speed Rate):
                  </label>
                  <div className="flex gap-1">
                    {[0.8, 1.0, 1.2, 1.5].map(rate => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => setSpeechRate(rate)}
                        className={`px-2 py-1 rounded text-[11px] font-mono font-semibold transition-all cursor-pointer ${
                          speechRate === rate
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>

                {/* Voice Selection dropdown if multiple voices available */}
                <div>
                  <label className="text-slate-400 text-[11px] font-medium block mb-1">
                    เสียงผู้ช่วย (Speech Voice Engine):
                  </label>
                  <select
                    value={selectedVoiceURI}
                    onChange={(e) => setSelectedVoiceURI(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-[11px] text-slate-200 rounded px-2 py-1 focus:outline-hidden"
                  >
                    {availableVoices.length > 0 ? (
                      availableVoices.map(v => (
                        <option key={v.voiceURI} value={v.voiceURI}>
                          {v.name} ({v.lang})
                        </option>
                      ))
                    ) : (
                      <option value="">Default Thai Voice Engine</option>
                    )}
                  </select>
                </div>
              </div>
            </div>

            {/* Bottom Footer Note */}
            <div className="p-3 bg-slate-950 border-t border-slate-800 text-[10px] text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1">
                <DesktopIcon size={14} className="text-indigo-400" />
                <span>ควบคุมการออกเสียงแบบไร้สัมผัส ผ่าน Web Speech Synthesis & Gemini 3.6</span>
              </span>
              <span className="text-indigo-300 font-mono font-semibold">Voice Advisor v2.0</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
