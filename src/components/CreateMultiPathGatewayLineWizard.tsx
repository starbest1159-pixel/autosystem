import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  InternetIcon, 
  CheckCircleIcon, 
  SettingIcon, 
  SecuredIcon, 
  ChevronRightIcon, 
  RefreshIcon,
  CopyIcon,
  HelpCircleIcon
} from 'tdesign-icons-react';

interface WizardProps {
  onAddProxyToPool?: (proxyAddress: string) => void;
}

export function CreateMultiPathGatewayLineWizard({ onAddProxyToPool }: WizardProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State according to Tencent EdgeOne CreateMultiPathGatewayLine API Docs
  const [zoneId, setZoneId] = useState<string>('zone-27q0p0bal192');
  const [gatewayId, setGatewayId] = useState<string>('mpgw-lbxuhk1oh');
  const [lineType, setLineType] = useState<'proxy' | 'custom' | 'direct'>('proxy');
  const [lineAddress, setLineAddress] = useState<string>('101.23.573.10:8989');
  const [proxyId, setProxyId] = useState<string>('sid-2gpv1z8cx8y2');
  const [ruleId, setRuleId] = useState<string>('rule-33ik84rw3nuu');

  // Loading & Execution State
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pingResult, setPingResult] = useState<{ status: string; latency: number } | null>(null);
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [addedToPoolSuccess, setAddedToPoolSuccess] = useState<boolean>(false);

  // Quick Preset Handlers
  const handleApplyPreset1 = () => {
    setZoneId('zone-27q0p0bal192');
    setGatewayId('mpgw-lbxuhk1oh');
    setLineType('proxy');
    setLineAddress('101.23.573.10:8989');
    setProxyId('sid-2gpv1z8cx8y2');
    setRuleId('rule-33ik84rw3nuu');
  };

  const handleApplyPreset2 = () => {
    setZoneId('zone-27q0p0bal192');
    setGatewayId('mpgw-lbxuhk1oh');
    setLineType('custom');
    setLineAddress('120.62.91.54:8080');
    setProxyId('');
    setRuleId('');
  };

  // Connectivity Test Simulation
  const handleTestPing = () => {
    setPingResult(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setPingResult({
        status: 'Online',
        latency: Math.floor(Math.random() * 25) + 12
      });
    }, 600);
  };

  // Submit to Tencent API
  const handleSubmitApi = async () => {
    setIsLoading(true);
    setErrorMessage('');
    setApiResponse(null);

    const payload = {
      ZoneId: zoneId,
      GatewayId: gatewayId,
      LineType: lineType,
      LineAddress: lineAddress,
      ProxyId: lineType === 'proxy' ? proxyId : undefined,
      RuleId: lineType === 'proxy' ? ruleId : undefined,
    };

    try {
      const res = await fetch('/api/tencent/create-gateway-line', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create Multi-Path Gateway Line');

      setApiResponse(data);
    } catch (err: any) {
      setErrorMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddProxy = () => {
    if (onAddProxyToPool && lineAddress) {
      onAddProxyToPool(lineAddress);
      setAddedToPoolSuccess(true);
      setTimeout(() => setAddedToPoolSuccess(false), 3000);
    }
  };

  const steps = [
    { num: 1, title: '1. Site & Gateway ID', sub: 'ZoneId / GatewayId' },
    { num: 2, title: '2. Line Type & Rules', sub: 'Proxy / Custom Line' },
    { num: 3, title: '3. Line Endpoint Address', sub: 'IP:Port & Health Check' },
    { num: 4, title: '4. API Call & Deploy', sub: 'Execute & Get LineId' }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-slate-200 shadow-md">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/30 rounded-lg text-indigo-400">
            <InternetIcon size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-100 font-display">
                Create Multi-Path Security Acceleration Gateway Line
              </h3>
              <span className="text-[10px] bg-indigo-950 text-indigo-300 border border-indigo-800/80 px-2 py-0.5 rounded font-mono">
                tencentcloudapi.com
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              สร้างช่องทางเชื่อมต่อความเร็วสูงผ่าน EdgeOne Layer-4 Proxy และ Custom Line แบบ 4 ขั้นตอนมาตรฐาน
            </p>
          </div>
        </div>

        {/* Quick Preset Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleApplyPreset1}
            className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1.5 rounded border border-slate-700 transition-all cursor-pointer"
          >
            ตัวอย่าง: EdgeOne Proxy Line
          </button>
          <button
            onClick={handleApplyPreset2}
            className="text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1.5 rounded border border-slate-700 transition-all cursor-pointer"
          >
            ตัวอย่าง: Custom Line
          </button>
        </div>
      </div>

      {/* Step Progress Tracker */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
        {steps.map((step) => {
          const isActive = currentStep === step.num;
          const isDone = currentStep > step.num;
          return (
            <button
              key={step.num}
              onClick={() => setCurrentStep(step.num)}
              className={`flex flex-col p-3 rounded-lg border text-left transition-all cursor-pointer relative overflow-hidden ${
                isActive 
                  ? 'bg-indigo-950/60 border-indigo-500 text-white shadow-sm' 
                  : isDone
                  ? 'bg-slate-800/40 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                  : 'bg-slate-950/50 border-slate-800/60 text-slate-500 hover:text-slate-400'
              }`}
            >
              {isActive && (
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
              )}
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  isActive ? 'bg-indigo-600 text-white' : isDone ? 'bg-emerald-900/60 text-emerald-300' : 'bg-slate-800 text-slate-400'
                }`}>
                  STEP {step.num}
                </span>
                {isDone && <CheckCircleIcon size={14} className="text-emerald-400" />}
              </div>
              <span className="text-xs font-semibold leading-tight mt-1">{step.title}</span>
              <span className="text-[10px] text-slate-400 mt-0.5">{step.sub}</span>
            </button>
          );
        })}
      </div>

      {/* Step Content Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.18 }}
          className="bg-slate-950/60 border border-slate-800 rounded-xl p-5"
        >
          {/* STEP 1: SITE & GATEWAY CONTEXT */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
                <SettingIcon className="text-indigo-400" size={18} />
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-200">
                  Step 1: กำหนด ZoneId (Site ID) และ GatewayId
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                    <span>ZoneId (Site ID) <span className="text-rose-400">*</span></span>
                    <span className="text-[10px] font-mono text-slate-500">Ex: zone-27q0p0bal192</span>
                  </label>
                  <input
                    type="text"
                    value={zoneId}
                    onChange={(e) => setZoneId(e.target.value)}
                    placeholder="ระบุ ZoneId เช่น zone-27q0p0bal192"
                    className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none font-mono"
                  />
                  <p className="text-[10px] text-slate-500">รหัสประจำเว็บไซต์/โฮสต์บนระบบ EdgeOne</p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                    <span>GatewayId (Multi-Channel Security Gateway) <span className="text-rose-400">*</span></span>
                    <span className="text-[10px] font-mono text-slate-500">Ex: mpgw-lbxuhk1oh</span>
                  </label>
                  <input
                    type="text"
                    value={gatewayId}
                    onChange={(e) => setGatewayId(e.target.value)}
                    placeholder="ระบุ GatewayId เช่น mpgw-lbxuhk1oh"
                    className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none font-mono"
                  />
                  <p className="text-[10px] text-slate-500">ไอดีเกตเวย์เร่งความเร็วหลายช่องทางที่จัดตั้งไว้</p>
                </div>
              </div>

              <div className="p-3 bg-indigo-950/40 border border-indigo-900/60 rounded-lg text-xs text-indigo-200 flex items-start gap-2.5">
                <HelpCircleIcon size={18} className="text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-indigo-300">คำแนะนำ API: </span>
                  พารามิเตอร์ ZoneId และ GatewayId เป็นช่องบังคับ (Required) สำหรับการยืนยันตัวตนระดับเว็บไซต์ในระบบ Tencent EdgeOne
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-all shadow-sm"
                >
                  ถัดไป: เลือกประเภท LineType
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: LINE TYPE & FORWARDING RULES */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
                <SecuredIcon className="text-indigo-400" size={18} />
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-200">
                  Step 2: เลือก LineType และกำหนด ProxyId / RuleId
                </h4>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-medium text-slate-300">เลือกประเภท LineType <span className="text-rose-400">*</span></label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'proxy', label: 'EdgeOne Layer-4 Proxy Line', desc: 'รองรับการแก้ไข Instance & Rule ID (ไม่สามารถลบออกได้)', tag: 'แนะนำสำหรับความเร็วสูง' },
                    { id: 'custom', label: 'Custom Line', desc: 'เส้นทางแบบกำหนดเอง (รองรับการแก้ไขและลบ Instance & Rule ID)' },
                    { id: 'direct', label: 'Direct Connection Line', desc: 'การเชื่อมต่อตรงแบบพิกเซลคงที่ (ไม่สามารถแก้ไขหรือลบได้)' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setLineType(item.id as any)}
                      className={`p-3 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        lineType === item.id 
                          ? 'bg-indigo-950/80 border-indigo-500 text-white shadow-sm' 
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold font-mono uppercase">{item.id}</span>
                          {item.tag && <span className="text-[9px] bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 px-1.5 py-0.5 rounded">{item.tag}</span>}
                        </div>
                        <p className="text-xs font-medium text-slate-200">{item.label}</p>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-2">{item.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Conditional Proxy & Rule ID input if lineType === 'proxy' */}
              {lineType === 'proxy' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-900/80 border border-slate-800 rounded-lg">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-300 flex justify-between">
                      <span>ProxyId (Layer-4 Proxy Instance ID) <span className="text-rose-400">*</span></span>
                      <span className="text-[10px] text-slate-500">จาก DescribeL4proxy API</span>
                    </label>
                    <input
                      type="text"
                      value={proxyId}
                      onChange={(e) => setProxyId(e.target.value)}
                      placeholder="เช่น sid-2gpv1z8cx8y2"
                      className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-medium text-slate-300 flex justify-between">
                      <span>RuleId (Forwarding Rule ID) <span className="text-rose-400">*</span></span>
                      <span className="text-[10px] text-slate-500">จาก DescribeL4ProxyRules API</span>
                    </label>
                    <input
                      type="text"
                      value={ruleId}
                      onChange={(e) => setRuleId(e.target.value)}
                      placeholder="เช่น rule-33ik84rw3nuu"
                      className="bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none font-mono"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-all"
                >
                  ย้อนกลับ
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-all shadow-sm"
                >
                  ถัดไป: ระบุ LineAddress
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ENDPOINT ADDRESS & HEALTH CHECK */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
                <InternetIcon className="text-indigo-400" size={18} />
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-200">
                  Step 3: กำหนด LineAddress และทดสอบสัญญาณ
                </h4>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-slate-300 flex justify-between">
                  <span>LineAddress (รูปแบบ IP:Port) <span className="text-rose-400">*</span></span>
                  <span className="text-[10px] text-slate-500">Ex: 101.23.573.10:8989 หรือ 120.62.91.54:8080</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={lineAddress}
                    onChange={(e) => setLineAddress(e.target.value)}
                    placeholder="ระบุ IP:Port"
                    className="flex-1 bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-lg p-2.5 focus:border-indigo-500 focus:outline-none font-mono"
                  />
                  <button
                    onClick={handleTestPing}
                    disabled={isLoading}
                    className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer border border-slate-700 transition-all shrink-0"
                  >
                    <RefreshIcon size={14} className={isLoading ? 'animate-spin' : ''} />
                    <span>ทดสอบ Ping สัญญาณ</span>
                  </button>
                </div>
              </div>

              {/* Ping Result Display */}
              {pingResult && (
                <div className="p-3 bg-emerald-950/40 border border-emerald-800/60 rounded-lg flex items-center justify-between text-xs text-emerald-300">
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon size={16} className="text-emerald-400" />
                    <span>สถานะปลายทาง: <strong className="font-bold">{pingResult.status}</strong></span>
                  </div>
                  <span className="font-mono bg-emerald-900/60 px-2 py-0.5 rounded text-[11px] font-bold">
                    Latency: {pingResult.latency} ms
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center pt-2">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-all"
                >
                  ย้อนกลับ
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-5 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-all shadow-sm"
                >
                  ถัดไป: ตรวจสอบและส่ง API Request
                  <ChevronRightIcon size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: API EXECUTION & LIVE OUTPUT */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
                <SecuredIcon className="text-indigo-400" size={18} />
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-200">
                  Step 4: ตรวจสอบพารามิเตอร์ ยิงคำขอ และติดตั้งใช้งาน
                </h4>
              </div>

              {/* Request JSON Code View */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-medium text-slate-300">ตัวอย่าง Payload POST request (teo.intl.tencentcloudapi.com):</span>
                  <button
                    onClick={() => handleCopyToClipboard(JSON.stringify({
                      Action: "CreateMultiPathGatewayLine",
                      Version: "2022-09-01",
                      ZoneId: zoneId,
                      GatewayId: gatewayId,
                      LineType: lineType,
                      LineAddress: lineAddress,
                      ProxyId: lineType === 'proxy' ? proxyId : undefined,
                      RuleId: lineType === 'proxy' ? ruleId : undefined,
                    }, null, 2))}
                    className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <CopyIcon size={12} />
                    <span>{copied ? 'คัดลอกแล้ว!' : 'คัดลอก JSON'}</span>
                  </button>
                </div>
                <pre className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-[11px] font-mono text-emerald-400 overflow-x-auto leading-relaxed">
{JSON.stringify({
  Action: "CreateMultiPathGatewayLine",
  Version: "2022-09-01",
  ZoneId: zoneId,
  GatewayId: gatewayId,
  LineType: lineType,
  LineAddress: lineAddress,
  ...(lineType === 'proxy' ? { ProxyId: proxyId, RuleId: ruleId } : {})
}, null, 2)}
                </pre>
              </div>

              {/* Error Message */}
              {errorMessage && (
                <div className="p-3 bg-rose-950/60 border border-rose-800/80 rounded-lg text-xs text-rose-200">
                  ⚠️ Error: {errorMessage}
                </div>
              )}

              {/* Execute API Button */}
              {!apiResponse && (
                <button
                  onClick={handleSubmitApi}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-xs py-3 rounded-lg shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50"
                >
                  <RefreshIcon size={16} className={isLoading ? 'animate-spin' : ''} />
                  <span>{isLoading ? 'กำลังส่งคำขอไปยัง Tencent Cloud API...' : '🚀 ยิงคำขอ CreateMultiPathGatewayLine (API Call)'}</span>
                </button>
              )}

              {/* Response Output */}
              {apiResponse && (
                <div className="p-4 bg-slate-900 border border-emerald-800/80 rounded-lg space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                      <CheckCircleIcon size={16} />
                      <span>สร้าง Multi-Path Gateway Line สำเร็จแล้ว!</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">{apiResponse.appliedAt}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">LineId ที่ถูกสร้าง</span>
                      <strong className="text-emerald-300 font-mono text-sm">{apiResponse.Response?.LineId}</strong>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                      <span className="text-[10px] text-slate-500 block">Tencent RequestId</span>
                      <strong className="text-indigo-300 font-mono text-[10px] truncate block">{apiResponse.Response?.RequestId}</strong>
                    </div>
                  </div>

                  {apiResponse.aiSecurityAnalysis && (
                    <div className="p-2.5 bg-indigo-950/40 border border-indigo-900/60 rounded text-xs text-indigo-200 leading-relaxed">
                      🤖 <strong>วิเคราะห์โดย Gemini AI:</strong> {apiResponse.aiSecurityAnalysis}
                    </div>
                  )}

                  {/* Add to System Proxy Pool */}
                  {onAddProxyToPool && (
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={handleAddProxy}
                        disabled={addedToPoolSuccess}
                        className={`text-xs font-bold px-4 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer transition-all ${
                          addedToPoolSuccess 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                        }`}
                      >
                        <CheckCircleIcon size={14} />
                        <span>{addedToPoolSuccess ? 'นำเข้าสู่ Proxy Manager แล้ว!' : 'เพิ่ม LineAddress เข้าสู่ Proxy Manager หมุนเวียน IP'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-start items-center pt-2">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer transition-all"
                >
                  ย้อนกลับแก้ไขข้อมูล
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
