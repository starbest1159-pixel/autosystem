import React, { useState, useRef, useEffect } from 'react';
import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon, FileIcon
} from 'tdesign-icons-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType } from '../../types';
import Tooltip from '../Tooltip';

interface EmailDbTabProps {
  records: EmailRecord[];
  onDeleteRecord: (id: string) => void;
  onExportData: (format: 'csv' | 'json') => void;
}

export function EmailDbTab({ records, onDeleteRecord, onExportData }: EmailDbTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [serviceFilter, setServiceFilter] = useState('ALL');

  const filtered = records.filter(record => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = 
      record.email.toLowerCase().includes(searchLower) || 
      record.status.toLowerCase().includes(searchLower);
    const matchesService = serviceFilter === 'ALL' || record.service === serviceFilter;
    return matchesSearch && matchesService;
  });

  return (
    <div className="max-w-6xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200">
      <div className="border-b border-slate-800 pb-4 mb-5 flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100 flex items-center gap-2">
            <DataBaseIcon className="text-indigo-500" size={16} /> ฐานข้อมูลอีเมล (Email Database)
          </h3>
          <p className="text-[10px] text-slate-500 mt-1">รายการบัญชีที่สมัครสำเร็จและล้มเหลว (บันทึกเข้ารหัสใน Local Sandbox)</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onExportData('csv')}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-[11px] font-medium transition-colors border border-slate-700"
          >
            <DownloadIcon size={14} /> Export CSV
          </button>
          <button 
            onClick={() => onExportData('json')}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded text-[11px] font-medium transition-colors border border-slate-700"
          >
            <DownloadIcon size={14} /> Export JSON
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6 bg-slate-950 p-4 rounded-lg border border-slate-800">
        <div className="flex-1 flex flex-col gap-1.5">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">
            ค้นหา (Search)
          </span>
          <input
            type="text"
            placeholder="ค้นหาชื่ออีเมล หรือสถานะ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded pl-9 pr-3 py-2 w-full focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="md:w-48 flex flex-col gap-1.5">
          <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">
            กรองบริการ (Filter)
          </span>
          <select 
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded px-3 py-2 w-full focus:outline-none focus:border-indigo-500"
          >
            <option value="ALL">ทั้งหมด (All Services)</option>
            <option value="Gmail (google.com)">Gmail</option>
            <option value="Outlook">Outlook</option>
            <option value="Yahoo">Yahoo</option>
            <option value="ProtonMail">ProtonMail</option>
          </select>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs whitespace-nowrap">
            <thead className="bg-slate-900 border-b border-slate-800 text-slate-400">
              <tr>
                <th className="px-4 py-3 font-semibold w-12">ลำดับ</th>
                <th className="px-4 py-3 font-semibold">บริการ</th>
                <th className="px-4 py-3 font-semibold">อีเมล (Email)</th>
                <th className="px-4 py-3 font-semibold">รหัสผ่าน (Masked)</th>
                <th className="px-4 py-3 font-semibold">สถานะ</th>
                <th className="px-4 py-3 font-semibold">เวลา (Timestamp)</th>
                <th className="px-4 py-3 font-semibold text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                      <DataBaseIcon size={32} className="text-slate-700" />
                      <p>ไม่พบข้อมูลบัญชีอีเมล</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((record, index) => (
                  <tr key={record.id} className="hover:bg-slate-900/50 transition-colors">
                    <td className="px-4 py-3 text-slate-500">{index + 1}</td>
                    <td className="px-4 py-3">
                      <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px] font-medium border border-slate-700">
                        {record.service}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-300">{record.email}</td>
                    <td className="px-4 py-3 text-slate-500 font-mono tracking-wider">{record.passwordMasked}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        record.status === 'สำเร็จ' ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-900' :
                        record.status === 'ล้มเหลว' ? 'bg-rose-950/50 text-rose-400 border border-rose-900' :
                        'bg-amber-950/50 text-amber-400 border border-amber-900'
                      }`}>
                        {record.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{record.time}</td>
                    <td className="px-4 py-3 text-center">
                      <button 
                        onClick={() => onDeleteRecord(record.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-slate-800 transition-colors"
                        title="ลบรายการ"
                      >
                        <DeleteIcon size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
