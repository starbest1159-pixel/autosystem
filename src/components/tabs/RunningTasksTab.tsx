import React, { useState, useRef, useEffect } from 'react';
import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon, FileIcon
} from 'tdesign-icons-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType } from '../../types';
import Tooltip from '../Tooltip';

interface RunningTasksTabProps {
  isRunning: boolean;
  onStopSimulation: () => void;
  onStartSimulation: () => void;
  simulationProgress: number;
  simulationSuccessCount: number;
  simulationFailCount: number;
  simulationTotalCount: number;
  config: RegisterTaskConfig;
}

export function RunningTasksTab({
  isRunning,
  onStopSimulation,
  onStartSimulation,
  simulationProgress,
  simulationSuccessCount,
  simulationFailCount,
  simulationTotalCount,
  config,
}: RunningTasksTabProps) {
  return (
    <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-lg p-6 text-slate-200">
      <div className="border-b border-slate-800 pb-4 mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider font-display text-slate-100">สถานะแคมเปญอัตโนมัติ (Active Pipelines)</h3>
          <p className="text-[10px] text-slate-500 mt-1">ตรวจสอบและควบคุมการทำงานของทาสก์ลงทะเบียนที่ถูกส่งลงระบบ</p>
        </div>
        <div className="flex items-center gap-2">
          {isRunning ? (
            <span className="text-[10px] bg-emerald-950 border border-emerald-800 text-emerald-400 font-bold px-2 py-1 rounded animate-pulse">
              RUNNING
            </span>
          ) : (
            <span className="text-[10px] bg-slate-800 border border-slate-700 text-slate-400 font-bold px-2 py-1 rounded">
              IDLE
            </span>
          )}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-900 border-b border-slate-800 text-slate-400 text-[10px] uppercase font-bold">
            <tr>
              <th className="p-3">แผนงาน ID</th>
              <th className="p-3">บริการ</th>
              <th className="p-3">ความคืบหน้า</th>
              <th className="p-3 text-center">ความเร็ว</th>
              <th className="p-3 text-center">สถานะ</th>
              <th className="p-3 text-right">การจัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/40">
            <tr>
              <td className="p-3 font-mono text-indigo-400 font-bold">#AP-9921</td>
              <td className="p-3">
                <span className="font-semibold text-slate-200">{config.targetService}</span>
                <p className="text-[10px] text-slate-500">{config.domain}</p>
              </td>
              <td className="p-3 w-64">
                <div className="flex items-center justify-between mb-1 text-[10px] text-slate-400">
                  <span>{isRunning ? `${simulationSuccessCount + simulationFailCount} / ${simulationTotalCount}` : 'เสร็จสิ้น'}</span>
                  <span>{isRunning ? `${simulationProgress}%` : '100%'}</span>
                </div>
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-indigo-500 h-full transition-all duration-300"
                    style={{ width: isRunning ? `${simulationProgress}%` : '100%' }}
                  />
                </div>
              </td>
              <td className="p-3 text-center font-mono font-semibold text-slate-300">{config.speed} req/s</td>
              <td className="p-3 text-center">
                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                  isRunning 
                    ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}>
                  {isRunning ? 'กำลังทำงาน' : 'เสร็จสมบูรณ์'}
                </span>
              </td>
              <td className="p-3 text-right">
                {isRunning ? (
                  <button
                    onClick={onStopSimulation}
                    className="bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 text-[10px] font-bold px-2.5 py-1.5 rounded transition-all cursor-pointer"
                  >
                    หยุดทำงาน
                  </button>
                ) : (
                  <button
                    onClick={onStartSimulation}
                    className="bg-indigo-650 hover:bg-indigo-600 text-white text-[10px] font-bold px-2.5 py-1.5 rounded transition-all cursor-pointer"
                  >
                    เริ่มทำงาน
                  </button>
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ==========================================
// 3. SETTINGS TAB (การตั้งค่าทั่วไป / API Keys / Proxy / Captcha)
// ==========================================
