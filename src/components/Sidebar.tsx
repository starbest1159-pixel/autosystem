import React from 'react';
import { motion } from 'motion/react';
import { 
  DashboardIcon, PlayIcon, ActivityIcon, SettingIcon, KeyIcon, InternetIcon, SecuredIcon, 
  DataBaseIcon, DownloadIcon, FileIcon, UserIcon, LogoutIcon, MailIcon, HelpCircleIcon, ChatIcon
} from 'tdesign-icons-react';
import { UserProfile } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: UserProfile;
  onLogout: () => void;
  onShowTour: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, currentUser, onLogout, onShowTour }: SidebarProps) {
  // Navigation tabs with grouping as per the UI screenshot
  const mainNav = [
    { id: 'dashboard', label: 'แดชบอร์ด', icon: DashboardIcon },
    { id: 'start', label: 'เริ่มงาน', icon: PlayIcon },
    { id: 'running', label: 'งานที่กำลังทำ', icon: ActivityIcon },
    { id: 'aitools', label: 'ผู้ช่วย AI (Gemini)', icon: ChatIcon },
  ];

  const settingsNav = [
    { id: 'config', label: 'การตั้งค่า', icon: SettingIcon },
    { id: 'apikeys', label: 'API Keys', icon: KeyIcon },
    { id: 'proxy', label: 'Proxy Manager', icon: InternetIcon },
    { id: 'captcha', label: 'Captcha Solver', icon: SecuredIcon },
  ];

  const dataNav = [
    { id: 'emaildb', label: 'ฐานข้อมูล Email', icon: DataBaseIcon },
    { id: 'export', label: 'ส่งออกข้อมูล', icon: DownloadIcon },
    { id: 'logs', label: 'ประวัติ Log', icon: FileIcon },
  ];

  const accountNav = [
    { id: 'profile', label: 'โปรไฟล์', icon: UserIcon },
    { id: 'manual', label: 'คู่มือการใช้งาน', icon: HelpCircleIcon },
  ];

  const renderNavGroup = (items: { id: string; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[]) => {
    return (
      <ul className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id)}
                className={`relative w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-medium transition-colors cursor-pointer select-none ${
                  isActive 
                    ? 'text-indigo-950 font-semibold shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarActivePill"
                    className="absolute inset-0 bg-slate-200/80 border-l-3 border-indigo-600 rounded-md"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-3">
                  <Icon size={16} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
                  <span>{item.label}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    );
  };

  return (
    <aside 
      id="sidebar-nav"
      className="w-64 bg-white border-r border-slate-200/80 flex flex-col h-screen overflow-y-auto select-none p-4"
    >
      {/* Brand Logo Header */}
      <div className="flex items-center gap-3 px-2 py-3 border-b border-slate-200/80 mb-5">
        <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center shadow">
          <MailIcon className="text-white" size={20} />
        </div>
        <div>
          <h1 className="font-semibold text-sm text-slate-900 font-display tracking-tight">AutoMail Pro</h1>
          <p className="text-[10px] text-slate-400">v2.4.1 - ระบบอัตโนมัติ</p>
        </div>
      </div>

      {/* Group 1: General */}
      <div className="mb-4">
        {renderNavGroup(mainNav)}
      </div>

      {/* Group 2: Configuration */}
      <div className="mb-4">
        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-3 mb-1.5 font-display">การตั้งค่า</p>
        {renderNavGroup(settingsNav)}
      </div>

      {/* Group 3: Data */}
      <div className="mb-4">
        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-3 mb-1.5 font-display">ข้อมูล</p>
        {renderNavGroup(dataNav)}
      </div>

      {/* Group 4: Account */}
      <div className="mb-4">
        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-3 mb-1.5 font-display">บัญชี</p>
        {renderNavGroup(accountNav)}
        <ul className="space-y-1 mt-1">
          <li>
            <button
              onClick={onShowTour}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-medium text-indigo-600 hover:text-indigo-800 hover:bg-slate-50 transition-all"
            >
              <PlayIcon size={16} className="text-indigo-650" />
              <span>เริ่มแนะนำการใช้งานใหม่</span>
            </button>
          </li>
          <li>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-medium text-rose-650 hover:text-rose-800 hover:bg-slate-50 transition-all"
            >
              <LogoutIcon size={16} className="text-rose-600" />
              <span>ออกจากระบบ</span>
            </button>
          </li>
        </ul>
      </div>

      {/* Bottom Profile Info and Current Package Details */}
      <div className="mt-auto pt-4 border-t border-slate-200">
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
          <p className="text-[10px] text-slate-500">แพ็กเกจปัจจุบัน</p>
          <p className="text-xs font-bold text-slate-800 mt-0.5">{currentUser.plan}</p>
          <p className="text-[10px] text-slate-500 mt-1">หมดอายุ: {currentUser.expireDate}</p>
          <button 
            onClick={() => setActiveTab('profile')}
            className="w-full mt-2 bg-white hover:bg-slate-100 text-slate-700 text-[10px] font-semibold py-1.5 px-3 rounded text-center transition-all border border-slate-200 cursor-pointer shadow-sm"
          >
            จัดการแพ็กเกจ
          </button>
        </div>
      </div>
    </aside>
  );
}
