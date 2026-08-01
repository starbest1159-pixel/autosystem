import React, { useState, useRef } from 'react';
import { 
  ChatIcon, 
  LightbulbIcon, 
  ScanIcon, 
  SendIcon, 
  ImageIcon 
} from 'tdesign-icons-react';

export default function AiToolsTab() {
  const [activeMode, setActiveMode] = useState<'thinking' | 'fast' | 'vision'>('thinking');
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // For vision mode
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageMimeType, setImageMimeType] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Str = event.target?.result as string;
      setImagePreview(base64Str);
      setImageMimeType(file.type);
    };
    reader.readAsDataURL(file);
  };

  const extractBase64Data = (dataUrl: string) => {
    const commaIndex = dataUrl.indexOf(',');
    return dataUrl.slice(commaIndex + 1);
  };

  const handleSubmit = async () => {
    if (!prompt.trim() && !imagePreview) return;
    
    setIsLoading(true);
    setError('');
    setResponse('');

    try {
      let endpoint = '/api/gemini/thinking';
      let payload: any = { prompt };

      if (activeMode === 'fast') {
        endpoint = '/api/gemini/fast';
      } else if (activeMode === 'vision') {
        endpoint = '/api/gemini/vision';
        if (!imagePreview) {
          throw new Error('Please upload an image first.');
        }
        payload.imageBase64 = extractBase64Data(imagePreview);
        payload.mimeType = imageMimeType;
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to fetch from Gemini API');
      }

      setResponse(data.text);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2 mb-2 font-display">
          <ChatIcon className="text-indigo-500" />
          ผู้ช่วยอัจฉริยะ (AI Assistant)
        </h2>
        <p className="text-sm text-slate-400 mb-6">
          เลือกโหมดการทำงานของ Gemini AI ตามความเหมาะสมของงานที่คุณต้องการ
        </p>

        {/* Mode Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button 
            onClick={() => setActiveMode('thinking')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col gap-2 ${
              activeMode === 'thinking' 
                ? 'bg-indigo-900/40 border-indigo-500 shadow-sm' 
                : 'bg-slate-950 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <ChatIcon className={activeMode === 'thinking' ? 'text-indigo-400' : 'text-slate-500'} />
              <span className={`font-semibold ${activeMode === 'thinking' ? 'text-indigo-100' : 'text-slate-300'}`}>High Thinking</span>
            </div>
            <span className="text-[10px] text-slate-400">gemini-3.1-pro-preview. เหมาะสำหรับงานที่ซับซ้อนที่ต้องใช้การคิดวิเคราะห์เชิงลึก (Thinking Level: High)</span>
          </button>
          
          <button 
            onClick={() => setActiveMode('fast')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col gap-2 ${
              activeMode === 'fast' 
                ? 'bg-emerald-900/40 border-emerald-500 shadow-sm' 
                : 'bg-slate-950 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <LightbulbIcon className={activeMode === 'fast' ? 'text-emerald-400' : 'text-slate-500'} />
              <span className={`font-semibold ${activeMode === 'fast' ? 'text-emerald-100' : 'text-slate-300'}`}>Low-Latency</span>
            </div>
            <span className="text-[10px] text-slate-400">gemini-3.1-flash-lite. เหมาะสำหรับคำถามทั่วไปที่ต้องการคำตอบอย่างรวดเร็ว ตอบสนองไว</span>
          </button>
          
          <button 
            onClick={() => setActiveMode('vision')}
            className={`p-4 rounded-xl border text-left transition-all flex flex-col gap-2 ${
              activeMode === 'vision' 
                ? 'bg-blue-900/40 border-blue-500 shadow-sm' 
                : 'bg-slate-950 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <ScanIcon className={activeMode === 'vision' ? 'text-blue-400' : 'text-slate-500'} />
              <span className={`font-semibold ${activeMode === 'vision' ? 'text-blue-100' : 'text-slate-300'}`}>Analyze Images</span>
            </div>
            <span className="text-[10px] text-slate-400">gemini-3.1-pro-preview. อัปโหลดรูปภาพเพื่อให้อธิบายหรือวิเคราะห์องค์ประกอบในภาพ</span>
          </button>
        </div>

        {/* Input Area */}
        <div className="space-y-4">
          {activeMode === 'vision' && (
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
                  <div className="text-sm text-slate-400">ลากรูปภาพมาวางที่นี่ หรือคลิกเพื่ออัปโหลด</div>
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs px-4 py-2 rounded font-semibold transition-colors"
                  >
                    เลือกไฟล์
                  </button>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
          )}

          <div className="relative">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="พิมพ์คำถามของคุณที่นี่..."
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl px-4 py-3 min-h-[120px] focus:outline-none focus:border-indigo-500 font-sans resize-y pb-12"
            />
            <button
              onClick={handleSubmit}
              disabled={isLoading || (!prompt.trim() && !imagePreview)}
              className="absolute bottom-3 right-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-600 text-white p-2 rounded-lg transition-all flex items-center justify-center cursor-pointer shadow-sm disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-slate-400 border-t-white rounded-full animate-spin" />
              ) : (
                <SendIcon size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mt-4 p-3 bg-rose-950/30 border border-rose-900/50 rounded-lg text-rose-400 text-xs flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
            {error}
          </div>
        )}

        {/* Response Area */}
        {response && (
          <div className="mt-6 pt-6 border-t border-slate-800">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">คำตอบจากระบบ</h3>
            <div className="prose prose-invert prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800 rounded-xl bg-slate-900/50 p-5 border border-slate-800/80">
              <div dangerouslySetInnerHTML={{ __html: response.replace(/\n/g, '<br />') }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
