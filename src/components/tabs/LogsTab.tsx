import React, { useState, useRef, useEffect } from 'react';
import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon, FileIcon
} from 'tdesign-icons-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType } from '../../types';
import Tooltip from '../Tooltip';

interface LogsTabProps {
  logs: LogEntry[];
  onClearLogs: () => void;
}

export function LogsTab({ logs, onClearLogs }: LogsTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'ALL' || log.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="max-w-6xl mx-auto bg-white border border-slate-200 rounded-lg p-6 text-slate-800 shadow-sm">
      <div className="border-b border-slate-100 pb-4 mb-5 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-900 flex items-center gap-2">
            <ActivityIcon className="text-indigo-600" size={16} /> บันทึกการทำงานระบบ (System Execution Logs)
          </h3>
          <p className="text-[10px] text-slate-400 mt-1">ประวัติการทำงานของบอทลงทะเบียน สัญญาณเครือข่าย และสถานะ Captcha แบบเรียลไทม์</p>
        </div>
        <Tooltip content="ล้างประวัติการทำงานทั้งหมดในเซสชันนี้">
          <button
            onClick={onClearLogs}
            className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-semibold px-3 py-2 rounded transition-all cursor-pointer shadow-sm"
          >
            <DeleteIcon size={13} /> ล้างบันทึกประวัติ
          </button>
        </Tooltip>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-4">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <SearchIcon size={14} />
          </span>
          <input
            type="text"
            placeholder="ค้นหาข้อความบันทึก..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded pl-9 pr-3 py-2 w-full focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          <span className="text-xs text-slate-500 font-medium">ประเภท:</span>
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200/80">
            {['ALL', 'info', 'success', 'warning', 'error'].map((t) => (
              <button
                key={t}
                onClick={() => setTypeFilter(t)}
                className={`px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase transition-all cursor-pointer ${
                  typeFilter === t
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {t === 'ALL' ? 'ทั้งหมด' : t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Logs Display */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
        <div className="max-h-96 overflow-y-auto font-mono text-[11px] p-4 flex flex-col gap-2">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-8 text-slate-400">ไม่พบข้อมูลบันทึกระบบที่ต้องการค้นหา</div>
          ) : (
            filteredLogs.map((log) => {
              const badgeClass = 
                log.type === 'success' ? 'text-emerald-700 bg-emerald-50 border-emerald-200' :
                log.type === 'warning' ? 'text-amber-700 bg-amber-50 border-amber-200' :
                log.type === 'error' ? 'text-rose-700 bg-rose-50 border-rose-200' :
                'text-blue-700 bg-blue-50 border-blue-200';
              
              return (
                <div key={log.id} className="flex items-start gap-3 border-b border-slate-200/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-slate-400 shrink-0 select-none">[{log.timestamp}]</span>
                  <span className={`px-1.5 py-0.2 rounded border text-[9px] font-bold uppercase shrink-0 ${badgeClass}`}>
                    {log.type}
                  </span>
                  <span className="text-slate-750 leading-relaxed break-all">{log.message}</span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

