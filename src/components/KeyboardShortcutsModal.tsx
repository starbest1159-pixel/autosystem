import React from 'react';
import { CloseIcon, DesktopIcon, PlayIcon, SearchIcon, ActivityIcon } from 'tdesign-icons-react';

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function KeyboardShortcutsModal({ isOpen, onClose }: KeyboardShortcutsModalProps) {
  if (!isOpen) return null;

  const shortcutGroups = [
    {
      title: 'การสลับเมนูหลัก (Navigation)',
      shortcuts: [
        { key: 'Ctrl + K / Cmd + K', description: 'เปิด Command Palette สำหรับสั่งการด่วนด้วยคีย์บอร์ด' },
        { key: 'Ctrl + 1', description: 'สลับไปเมนู แดชบอร์ดหลัก (Dashboard)' },
        { key: 'Ctrl + 2', description: 'สลับไปเมนู เริ่มงาน (Start Task)' },
        { key: 'Ctrl + 3', description: 'สลับไปเมนู งานที่กำลังทำ (Running Tasks)' },
        { key: 'Ctrl + 4', description: 'สลับไปเมนู ผู้ช่วย AI Gemini' },
        { key: 'Ctrl + 5', description: 'สลับไปเมนู การตั้งค่า (Configuration)' },
        { key: 'Ctrl + 6', description: 'สลับไปเมนู Proxy Manager' },
        { key: 'Ctrl + 7', description: 'สลับไปเมนู ฐานข้อมูล Email' },
        { key: 'Ctrl + 8', description: 'สลับไปเมนู ประวัติ Log' },
      ]
    },
    {
      title: 'การควบคุมแคมเปญและการประมวลผล (Task Control)',
      shortcuts: [
        { key: 'Space', description: 'สลับเริ่มทำงาน / หยุดแคมเปญลงทะเบียนอัตโนมัติ (เมื่อกดที่ Command Palette)' },
        { key: 'Ctrl + R', description: 'รีเฟรชข้อมูลตัววัดความเสถียรและ Metrics บนคอมพิวเตอร์' },
        { key: 'Esc', description: 'ปิดหน้าต่างป๊อปอัพ หรือ Command Palette' },
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="bg-white border border-slate-300 rounded-xl shadow-2xl w-full max-w-xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-indigo-600 rounded-md text-white">
              <DesktopIcon size={18} />
            </div>
            <div>
              <h3 className="font-semibold text-xs uppercase tracking-wider font-display text-indigo-100">
                คู่มือคีย์ลัดสำหรับคอมพิวเตอร์ (PC & Desktop Keyboard Shortcuts)
              </h3>
              <p className="text-[11px] text-slate-300 mt-0.5">
                ปุ่มลัดเพื่อเพิ่มประสิทธิภาพและความรวดเร็วในการควบคุมระบบอัตโนมัติ
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded transition-colors cursor-pointer"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Shortcuts List */}
        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-5">
          {shortcutGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-2">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-display border-b border-slate-200 pb-1">
                {group.title}
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {group.shortcuts.map((sc, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200 text-xs">
                    <span className="text-slate-600 font-medium">{sc.description}</span>
                    <kbd className="px-2 py-1 bg-white border border-slate-300 rounded text-slate-800 font-mono font-bold text-[11px] shadow-2xs shrink-0">
                      {sc.key}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-slate-100 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-md shadow-xs transition-all cursor-pointer"
          >
            เข้าใจแล้ว (ตกลง)
          </button>
        </div>
      </div>
    </div>
  );
}
