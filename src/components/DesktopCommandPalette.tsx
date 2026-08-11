import React, { useState, useEffect } from 'react';
import { 
  SearchIcon, 
  DashboardIcon, 
  PlayIcon, 
  ActivityIcon, 
  SettingIcon, 
  KeyIcon, 
  InternetIcon, 
  SecuredIcon, 
  DataBaseIcon, 
  DownloadIcon, 
  FileIcon, 
  UserIcon, 
  HelpCircleIcon, 
  ChatIcon,
  CloseIcon,
  DesktopIcon
} from 'tdesign-icons-react';

interface CommandItem {
  id: string;
  category: 'Navigation' | 'Actions' | 'System';
  label: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  shortcut?: string;
  action: () => void;
}

interface DesktopCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
  isRunning: boolean;
  onStartSimulation: () => void;
  onStopSimulation: () => void;
  onRefresh: () => void;
  onShowShortcuts: () => void;
}

export function DesktopCommandPalette({
  isOpen,
  onClose,
  setActiveTab,
  isRunning,
  onStartSimulation,
  onStopSimulation,
  onRefresh,
  onShowShortcuts
}: DesktopCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands: CommandItem[] = [
    {
      id: 'tab-dashboard',
      category: 'Navigation',
      label: 'ไปที่ แดชบอร์ดหลัก (Dashboard)',
      description: 'ดูภาพรวมสถิติ กราฟ Recharts Latency และ AI Performance Advisor',
      icon: DashboardIcon,
      shortcut: 'Ctrl+1',
      action: () => { setActiveTab('dashboard'); onClose(); }
    },
    {
      id: 'tab-start',
      category: 'Navigation',
      label: 'ไปที่ เริ่มงาน (Start Task)',
      description: 'ตั้งค่าการลงทะเบียนเลือกบริการ จำนวนบัญชี และกดเริ่มงาน',
      icon: PlayIcon,
      shortcut: 'Ctrl+2',
      action: () => { setActiveTab('start'); onClose(); }
    },
    {
      id: 'tab-running',
      category: 'Navigation',
      label: 'ไปที่ งานที่กำลังทำ (Running Tasks)',
      description: 'ติดตามความคืบหน้าเรียลไทม์ และสถานะการทำงานของเธรด',
      icon: ActivityIcon,
      shortcut: 'Ctrl+3',
      action: () => { setActiveTab('running'); onClose(); }
    },
    {
      id: 'tab-aitools',
      category: 'Navigation',
      label: 'ไปที่ ผู้ช่วย AI Gemini (AI Tools)',
      description: 'ใช้ AI สร้างบัญชี วิเคราะห์ และแชทถามตอบคำแนะนำการปรับปรุงระบบ',
      icon: ChatIcon,
      shortcut: 'Ctrl+4',
      action: () => { setActiveTab('aitools'); onClose(); }
    },
    {
      id: 'tab-config',
      category: 'Navigation',
      label: 'ไปที่ การตั้งค่า (Configuration)',
      description: 'ตั้งค่าเธรดคู่ขนาน ความหน่วง Speed และระบบส่งออกข้อมูล',
      icon: SettingIcon,
      shortcut: 'Ctrl+5',
      action: () => { setActiveTab('config'); onClose(); }
    },
    {
      id: 'tab-proxy',
      category: 'Navigation',
      label: 'ไปที่ Proxy Manager',
      description: 'อัปโหลดและตรวจสอบคุณภาพรายชื่อ Proxy Server',
      icon: InternetIcon,
      shortcut: 'Ctrl+6',
      action: () => { setActiveTab('proxy'); onClose(); }
    },
    {
      id: 'tab-emaildb',
      category: 'Navigation',
      label: 'ไปที่ ฐานข้อมูล Email',
      description: 'เรียกดู ตรวจสอบ และจัดการรายการอีเมลที่บันทึกไว้ใน Local Storage',
      icon: DataBaseIcon,
      shortcut: 'Ctrl+7',
      action: () => { setActiveTab('emaildb'); onClose(); }
    },
    {
      id: 'tab-logs',
      category: 'Navigation',
      label: 'ไปที่ ประวัติ Log ระบบ',
      description: 'ดูบันทึก Log บันทึกเหตุการณ์ และความผิดพลาดละเอียด',
      icon: FileIcon,
      shortcut: 'Ctrl+8',
      action: () => { setActiveTab('logs'); onClose(); }
    },
    {
      id: 'action-toggle-run',
      category: 'Actions',
      label: isRunning ? 'หยุดแคมเปญชั่วคราว (Pause Task)' : 'เริ่มต้นเริ่มงานอัตโนมัติ (Start Campaign)',
      description: isRunning ? 'หยุดกระบวนการลงทะเบียนคู่ขนานทั้งหมด' : 'ส่งคำสั่งเริ่มประมวลผลกระบวนการสมัครอัตโนมัติ',
      icon: isRunning ? ActivityIcon : PlayIcon,
      shortcut: 'Space',
      action: () => {
        if (isRunning) onStopSimulation();
        else onStartSimulation();
        onClose();
      }
    },
    {
      id: 'action-refresh',
      category: 'System',
      label: 'รีเฟรชข้อมูลตัววัดระบบ (Refresh Metrics)',
      description: 'อัปเดตเวลาและสถิติการใช้งานหน่วยประมวลผลเซิร์ฟเวอร์',
      icon: SearchIcon,
      shortcut: 'Ctrl+R',
      action: () => { onRefresh(); onClose(); }
    },
    {
      id: 'action-shortcuts',
      category: 'System',
      label: 'เปิดคู่มือคีย์ลัดสำหรับคอมพิวเตอร์ (PC Keyboard Shortcuts)',
      description: 'ดูรายการคีย์ลัดทั้งหมดสำหรับใช้ควบคุมผ่านคีย์บอร์ด PC',
      icon: DesktopIcon,
      shortcut: '?',
      action: () => { onShowShortcuts(); onClose(); }
    }
  ];

  const filteredCommands = commands.filter(c => 
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.description.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-20 p-4 animate-fade-in">
      <div 
        className="bg-white border border-slate-300 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-slate-200 flex items-center gap-3 bg-slate-50/50">
          <SearchIcon size={20} className="text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="พิมพ์คำสั่ง ค้นหาเมนู หรือกดเลือกรายการควบคุมระบบ PC (Ctrl+K)..."
            className="w-full bg-transparent text-sm text-slate-800 focus:outline-hidden font-sans placeholder-slate-400"
          />
          <div className="flex items-center gap-1 shrink-0">
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-white border border-slate-300 rounded text-slate-500 shadow-2xs">ESC</kbd>
            <button 
              onClick={onClose}
              className="p-1 hover:bg-slate-200/80 rounded text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <CloseIcon size={16} />
            </button>
          </div>
        </div>

        {/* Command Options List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              ไม่พบรายการคำสั่งที่ตรงกับ "{query}"
            </div>
          ) : (
            filteredCommands.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between p-2.5 rounded-lg text-xs cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-indigo-600 text-white shadow-xs' 
                      : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-md shrink-0 ${
                      isSelected ? 'bg-indigo-500 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Icon size={16} />
                    </div>
                    <div>
                      <div className="font-semibold flex items-center gap-2">
                        <span>{item.label}</span>
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                          isSelected ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {item.category}
                        </span>
                      </div>
                      <p className={`text-[11px] mt-0.5 ${isSelected ? 'text-indigo-100' : 'text-slate-500'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.shortcut && (
                    <kbd className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded shrink-0 shadow-2xs ${
                      isSelected ? 'bg-indigo-800 text-indigo-100 border border-indigo-500' : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {item.shortcut}
                    </kbd>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom Footer Tip */}
        <div className="px-4 py-2 bg-slate-100 border-t border-slate-200 text-[10px] text-slate-500 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span><kbd className="font-mono bg-white px-1 py-0.5 rounded border border-slate-300">↑↓</kbd> เพื่อเลือก</span>
            <span><kbd className="font-mono bg-white px-1 py-0.5 rounded border border-slate-300">Enter</kbd> เพื่อตกลง</span>
          </div>
          <span className="font-semibold text-indigo-700">AutoMail Pro Desktop Command Suite</span>
        </div>
      </div>
    </div>
  );
}
