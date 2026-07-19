import React, { useState } from 'react';
import { NotificationIcon, RefreshIcon, CheckCircleIcon, DataBaseIcon } from 'tdesign-icons-react';
import { UserProfile, SystemNotification } from '../types';
import Tooltip from './Tooltip';

interface HeaderProps {
  activeTab: string;
  currentUser: UserProfile;
  userProfiles: UserProfile[];
  onSwitchUser: (userId: string) => void;
  notifications: SystemNotification[];
  onMarkNotificationRead: (id: string) => void;
  onClearNotifications: () => void;
  onRefresh: () => void;
  lastUpdateTime: string;
}

export default function Header({
  activeTab,
  currentUser,
  userProfiles,
  onSwitchUser,
  notifications,
  onMarkNotificationRead,
  onClearNotifications,
  onRefresh,
  lastUpdateTime
}: HeaderProps) {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const getTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'แดชบอร์ดหลัก';
      case 'start': return 'เริ่มตั้งค่าการลงทะเบียน';
      case 'running': return 'งานที่กำลังทำงานอยู่';
      case 'config': return 'การตั้งค่าระบบอัตโนมัติ';
      case 'apikeys': return 'การตั้งค่า API Keys ของบุคคลที่สาม';
      case 'proxy': return 'จัดการเซิร์ฟเวอร์ Proxy';
      case 'captcha': return 'ระบบถอดรหัสภาพ Captcha Solver';
      case 'emaildb': return 'ฐานข้อมูลบัญชีอีเมลที่บันทึก';
      case 'export': return 'ดาวน์โหลดและส่งออกข้อมูล';
      case 'logs': return 'ระบบบันทึกเหตุการณ์ประวัติ Log';
      case 'profile': return 'จัดการโปรไฟล์และการแยกฐานข้อมูล';
      default: return 'แผงควบคุมระบบอัตโนมัติ';
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  // Extract first two letters for the circular avatar initials
  const getInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <header className="bg-white border-b border-slate-200/80 h-16 flex items-center justify-between px-6 select-none shrink-0">
      {/* Title & Timestamp */}
      <div className="flex flex-col">
        <h2 className="text-slate-900 font-semibold font-display text-base flex items-center gap-2">
          {getTitle()}
        </h2>
        <p className="text-[10px] text-slate-400 mt-0.5">
          อัปเดตล่าสุด: {lastUpdateTime}
        </p>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-4">
        {/* Production Mode Indicator Banner (Badge form) */}
        <Tooltip content="โมเดลระบบจำลองแบบแยกฐานข้อมูลเฉพาะบุคคล">
          <div className="bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] px-2.5 py-1 rounded flex items-center gap-1.5">
            <DataBaseIcon size={12} />
            <span className="font-semibold">ระบบแยกโปรไฟล์เด็ดขาด (Sandbox Mode)</span>
          </div>
        </Tooltip>

        {/* Live Status Indicator */}
        <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-md border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-emerald-700 text-xs font-semibold">ระบบออนไลน์</span>
        </div>

        {/* Refresh Action */}
        <Tooltip content="รีเฟรชข้อมูลแดชบอร์ด">
          <button 
            onClick={onRefresh}
            className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-md border border-slate-200 transition-all cursor-pointer shadow-sm"
          >
            <RefreshIcon size={14} />
          </button>
        </Tooltip>

        {/* Notifications Icon with Dropdown */}
        <div className="relative">
          <Tooltip content="แจ้งเตือนระบบ">
            <button 
              onClick={() => {
                setShowNotifDropdown(!showNotifDropdown);
                setShowProfileDropdown(false);
              }}
              className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-md border border-slate-200 transition-all relative cursor-pointer shadow-sm"
            >
              <NotificationIcon size={14} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </Tooltip>

          {showNotifDropdown && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-lg z-50 py-2">
              <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">แจ้งเตือนระบบ ({unreadCount})</span>
                {notifications.length > 0 && (
                  <button 
                    onClick={onClearNotifications}
                    className="text-[10px] text-indigo-600 hover:text-indigo-800 cursor-pointer font-semibold"
                  >
                    ล้างทั้งหมด
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-slate-400">
                    ไม่มีแจ้งเตือนใหม่ในระบบ
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => onMarkNotificationRead(notif.id)}
                      className={`px-4 py-2.5 border-b border-slate-100/60 hover:bg-slate-50 cursor-pointer transition-colors ${!notif.isRead ? 'bg-slate-50/50' : ''}`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-semibold ${!notif.isRead ? 'text-indigo-600' : 'text-slate-700'}`}>
                          {notif.title}
                        </span>
                        <span className="text-[9px] text-slate-400">{notif.time}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Multi-User Selector Badge matching DA top-right */}
        <div id="user-profile-header" className="relative">
          <Tooltip content="สลับโปรไฟล์ผู้ใช้และแยกฐานข้อมูล">
            <button
              onClick={() => {
                setShowProfileDropdown(!showProfileDropdown);
                setShowNotifDropdown(false);
              }}
              className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 p-1.5 rounded-lg border border-slate-200 transition-all cursor-pointer shadow-sm"
            >
              <div className={`w-7 h-7 rounded-full ${currentUser.avatarColor} flex items-center justify-center text-white font-bold text-xs shadow-sm`}>
                {getInitials(currentUser.name)}
              </div>
              <span className="text-slate-700 text-xs font-semibold pr-1.5 hidden md:inline">
                {currentUser.name.split(' - ')[0]}
              </span>
            </button>
          </Tooltip>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-lg shadow-lg z-50 py-2">
              <div className="px-4 py-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-500 block uppercase tracking-wider">สลับสิทธิ์การใช้งาน</span>
                <span className="text-[10px] text-slate-400 mt-0.5 block">ระบบจะสลับและบันทึกข้อมูลแยกขาดจากกัน</span>
              </div>
              <div className="p-1">
                {userProfiles.map((profile) => (
                  <button
                    key={profile.id}
                    onClick={() => {
                      onSwitchUser(profile.id);
                      setShowProfileDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-md transition-colors ${
                      profile.id === currentUser.id 
                        ? 'bg-slate-100 text-slate-900 font-semibold' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full ${profile.avatarColor} flex items-center justify-center text-white font-bold text-[10px]`}>
                        {getInitials(profile.name)}
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs">{profile.name}</span>
                        <span className="text-[9px] text-slate-400">{profile.email}</span>
                      </div>
                    </div>
                    {profile.id === currentUser.id && (
                      <CheckCircleIcon size={14} className="text-indigo-600" />
                    )}
                  </button>
                ))}
              </div>
              <div className="border-t border-slate-100 mt-2 pt-2 px-4 py-1 flex flex-col gap-1">
                <p className="text-[9px] text-indigo-600 font-semibold">สถานะสิทธิ์การเข้าถึงข้อมูล:</p>
                <p className="text-[9px] text-slate-500 leading-normal">
                  บัญชีผู้ใช้แต่ละท่านถูกคัดแยกคีย์ฐานข้อมูลไม่ซ้ำกัน ข้อมูลส่วนตัวไม่ไหลรวมกัน
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
