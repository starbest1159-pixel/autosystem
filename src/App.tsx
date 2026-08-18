import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardTab from './components/DashboardTab';
import OnboardingTour from './components/OnboardingTour';
import ScamWarningModal from './components/ScamWarningModal';
import UserManualTab from './components/UserManualTab';
import { 
  StartTab, RunningTasksTab, SettingsTab, EmailDbTab, LogsTab, ProfileTab 
} from './components/SecondaryTabs';
import AiToolsTab from './components/tabs/AiToolsTab';
import Login from './components/Login';
import { DesktopCommandPalette } from './components/DesktopCommandPalette';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import { SmartVoiceAdvisor } from './components/SmartVoiceAdvisor';
import { UserProfile, EmailRecord, LogEntry, SystemNotification, RegisterTaskConfig, ServiceType } from './types';
import { 
  USER_PROFILES, DEFAULT_CONFIGS, INITIAL_RECORDS, INITIAL_LOGS, INITIAL_NOTIFICATIONS 
} from './lib/state';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  // Current active tab state
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Dynamic user profiles state loaded from LocalStorage or USER_PROFILES defaults
  const [userProfiles, setUserProfiles] = useState<UserProfile[]>(() => {
    const cached = localStorage.getItem('automail_user_profiles');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        console.error('Failed to parse cached user profiles, falling back to default', e);
      }
    }
    return USER_PROFILES;
  });

  // Multi-user state: current active user ID
  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    return localStorage.getItem('automail_current_user_id') || 'user_da';
  });
  
  // State objects for current user data
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const cachedId = localStorage.getItem('automail_current_user_id') || 'user_da';
    const cachedProfiles = localStorage.getItem('automail_user_profiles');
    let profiles = USER_PROFILES;
    if (cachedProfiles) {
      try {
        profiles = JSON.parse(cachedProfiles);
      } catch (e) {}
    }
    return profiles.find(p => p.id === cachedId) || profiles[0];
  });
  const [config, setConfig] = useState<RegisterTaskConfig>(DEFAULT_CONFIGS.user_da);
  const [records, setRecords] = useState<EmailRecord[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  
  // Tour state
  const [showTour, setShowTour] = useState<boolean>(false);
  
  // Scam warning state
  const [showScamWarning, setShowScamWarning] = useState<boolean>(true);

  // Desktop Command Palette & Shortcuts Modal state
  const [showCommandPalette, setShowCommandPalette] = useState<boolean>(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState<boolean>(false);
  const [showVoiceAdvisorModal, setShowVoiceAdvisorModal] = useState<boolean>(false);

  // Global Keyboard Shortcuts for PC Desktop control (Ctrl+K, Ctrl+1..8, ?)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Ctrl+K / Cmd+K -> Toggle Command Palette
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandPalette(prev => !prev);
        return;
      }

      // If user is typing in an input or textarea, skip numeric navigation shortcuts
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }

      // Ctrl + 1..8 tab navigation
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) {
        if (e.key === '1') { e.preventDefault(); setActiveTab('dashboard'); }
        else if (e.key === '2') { e.preventDefault(); setActiveTab('start'); }
        else if (e.key === '3') { e.preventDefault(); setActiveTab('running'); }
        else if (e.key === '4') { e.preventDefault(); setActiveTab('aitools'); }
        else if (e.key === '5') { e.preventDefault(); setActiveTab('config'); }
        else if (e.key === '6') { e.preventDefault(); setActiveTab('proxy'); }
        else if (e.key === '7') { e.preventDefault(); setActiveTab('emaildb'); }
        else if (e.key === '8') { e.preventDefault(); setActiveTab('logs'); }
      }

      // '?' key to open keyboard shortcuts guide
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShowShortcutsModal(true);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);
  
  // Last updated timestamp
  const [lastUpdateTime, setLastUpdateTime] = useState<string>('');

  // Simulation Running state
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [simProgress, setSimProgress] = useState<number>(0);
  const [simSuccess, setSimSuccess] = useState<number>(0);
  const [simFail, setSimFail] = useState<number>(0);
  const [simPending, setSimPending] = useState<number>(0);
  const [simTotal, setSimTotal] = useState<number>(0);

  // Interval Ref
  const simIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Browser Notification state
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const requestNotificationPermission = () => {
    if (!('Notification' in window)) {
      alert('เบราว์เซอร์นี้ไม่รองรับการแจ้งเตือนระดับระบบ (Browser Notifications)');
      return;
    }
    Notification.requestPermission().then(permission => {
      setNotificationPermission(permission);
    });
  };

  const sendBrowserNotification = (title: string, message: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body: message,
          icon: '/favicon.ico'
        });
      } catch (err) {
        console.error('Failed to trigger browser notification:', err);
      }
    }
  };

  // Set initial update time
  useEffect(() => {
    updateTime();
  }, []);

  const updateTime = () => {
    const now = new Date();
    setLastUpdateTime(now.toTimeString().split(' ')[0]);
  };

  // Switch between user profiles and load correct database pool from localStorage
  const handleSwitchUser = (userId: string) => {
    if (isRunning) {
      alert('กรุณาหยุดแคมเปญการสมัครอัตโนมัติก่อนสลับโปรไฟล์ผู้ใช้');
      return;
    }
    setCurrentUserId(userId);
    localStorage.setItem('automail_current_user_id', userId);
    const profile = userProfiles.find(p => p.id === userId) || userProfiles[0];
    setCurrentUser(profile);
  };

  // Update profile settings dynamically and persist in localStorage
  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setCurrentUser(updatedProfile);
    const updatedProfiles = userProfiles.map(p => p.id === updatedProfile.id ? updatedProfile : p);
    setUserProfiles(updatedProfiles);
    localStorage.setItem('automail_user_profiles', JSON.stringify(updatedProfiles));
    
    // Log the profile update event
    const timestamp = new Date().toTimeString().split(' ')[0];
    const updateLogEntry: LogEntry = {
      id: `log_prof_update_${Date.now()}`,
      timestamp,
      message: 'ระบบอัปเดตข้อมูลโปรไฟล์และการตั้งค่าฐานข้อมูลเรียบร้อยแล้ว (อัปเดตแบบเรียลไทม์)',
      type: 'info',
      userId: updatedProfile.id
    };
    setLogs(prev => {
      const updated = [updateLogEntry, ...prev];
      localStorage.setItem(`automail_logs_${updatedProfile.id}`, JSON.stringify(updated));
      return updated;
    });

    // Add a system notification
    const updateNotif: SystemNotification = {
      id: `notif_prof_update_${Date.now()}`,
      title: 'อัปเดตการตั้งค่าโปรไฟล์และฐานข้อมูล',
      message: 'การปรับเปลี่ยนพารามิเตอร์ฐานข้อมูลแยก Tenant และคีย์จัดส่งสำเร็จลุล่วง',
      time: timestamp,
      isRead: false,
      userId: updatedProfile.id
    };
    setNotifications(prev => {
      const updated = [updateNotif, ...prev];
      localStorage.setItem(`automail_notifications_${updatedProfile.id}`, JSON.stringify(updated));
      return updated;
    });
  };

  // Add/Login new user profile dynamically
  const handleAddProfile = (name: string, email: string, plan: string) => {
    const newId = `user_${Date.now()}`;
    const avatarColors = ['bg-indigo-600', 'bg-emerald-600', 'bg-amber-600', 'bg-rose-600', 'bg-sky-600', 'bg-purple-600'];
    const randomColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];
    const newProfile: UserProfile = {
      id: newId,
      name,
      email,
      plan,
      expireDate: '31/12/2026',
      avatarColor: randomColor,
      registeredCount: 0,
      successCount: 0,
      pendingCount: 0,
      dbEngine: 'Isolated Sandbox (Local Web Storage)',
      dbHost: 'localhost:localstorage',
      passwordEncryption: true,
      maskPassword: false,
      webhookUrl: '',
      exportSchema: 'Standard (Email, Password, Service)'
    };
    
    const updatedProfiles = [...userProfiles, newProfile];
    setUserProfiles(updatedProfiles);
    localStorage.setItem('automail_user_profiles', JSON.stringify(updatedProfiles));
    
    // Switch to new user
    setCurrentUserId(newId);
    localStorage.setItem('automail_current_user_id', newId);
    setCurrentUser(newProfile);

    // Default configuration for new user
    const newConfig: RegisterTaskConfig = {
      targetService: 'Gmail (google.com)',
      domain: '@gmail.com',
      nameFormat: 'สุ่ม (Random)',
      count: 100,
      speed: 0.013888,
      useProxy: false,
      captchaSolver: false,
      savePassword: true,
      smsVerification: false,
      autoExport: true,
      proxyText: '',
      browserNotification: true
    };
    setConfig(newConfig);
    localStorage.setItem(`automail_config_${newId}`, JSON.stringify(newConfig));

    // Clear data pools for this new user
    setRecords([]);
    localStorage.setItem(`automail_records_${newId}`, JSON.stringify([]));
    setLogs([]);
    localStorage.setItem(`automail_logs_${newId}`, JSON.stringify([]));
    setNotifications([]);
    localStorage.setItem(`automail_notifications_${newId}`, JSON.stringify([]));

    // Notify of successful addition
    const timestamp = new Date().toTimeString().split(' ')[0];
    const welcomeNotif: SystemNotification = {
      id: `notif_welcome_${Date.now()}`,
      title: 'สร้างโปรไฟล์ใหม่แยกคีย์เรียบร้อย',
      message: `ระบบสร้างรหัสจัดเก็บเฉพาะรายบัญชี แยกโครงสร้างคีย์สำเร็จ สามารถเริ่มต้นใช้งานได้ทันที`,
      time: timestamp,
      isRead: false,
      userId: newId
    };
    setNotifications([welcomeNotif]);
    localStorage.setItem(`automail_notifications_${newId}`, JSON.stringify([welcomeNotif]));
  };

  // Remove/Logout user profile session
  const handleRemoveProfile = (userId: string) => {
    if (userProfiles.length <= 1) {
      alert('ไม่สามารถลบบัญชีผู้ใช้งานสุดท้ายออกจากระบบจำลองได้');
      return;
    }
    if (userId === currentUserId && isRunning) {
      alert('กรุณาหยุดการทำงานแคมเปญการสมัครก่อนทำการลบเซสชันนี้');
      return;
    }

    const updatedProfiles = userProfiles.filter(p => p.id !== userId);
    setUserProfiles(updatedProfiles);
    localStorage.setItem('automail_user_profiles', JSON.stringify(updatedProfiles));

    // Clear user-specific keys
    localStorage.removeItem(`automail_config_${userId}`);
    localStorage.removeItem(`automail_records_${userId}`);
    localStorage.removeItem(`automail_logs_${userId}`);
    localStorage.removeItem(`automail_notifications_${userId}`);
    localStorage.removeItem(`automail_tour_done_${userId}`);

    // If deleting active profile, switch to the first remaining one
    if (userId === currentUserId) {
      const fallbackProfile = updatedProfiles[0];
      setCurrentUserId(fallbackProfile.id);
      localStorage.setItem('automail_current_user_id', fallbackProfile.id);
      setCurrentUser(fallbackProfile);
    }
  };

  // Load and sync user-specific data upon Switching users or first load
  useEffect(() => {
    // 1. Config loading
    const cachedConfig = localStorage.getItem(`automail_config_${currentUserId}`);
    if (cachedConfig) {
      setConfig(JSON.parse(cachedConfig));
    } else {
      setConfig(DEFAULT_CONFIGS[currentUserId] || DEFAULT_CONFIGS.user_da);
    }

    // 2. Records database loading
    const cachedRecords = localStorage.getItem(`automail_records_${currentUserId}`);
    if (cachedRecords) {
      setRecords(JSON.parse(cachedRecords));
    } else {
      const seed = INITIAL_RECORDS[currentUserId] || [];
      setRecords(seed);
      localStorage.setItem(`automail_records_${currentUserId}`, JSON.stringify(seed));
    }

    // 3. System Logs loading
    const cachedLogs = localStorage.getItem(`automail_logs_${currentUserId}`);
    if (cachedLogs) {
      setLogs(JSON.parse(cachedLogs));
    } else {
      const seed = INITIAL_LOGS[currentUserId] || [];
      setLogs(seed);
      localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify(seed));
    }

    // 4. Notifications loading
    const cachedNotifs = localStorage.getItem(`automail_notifications_${currentUserId}`);
    if (cachedNotifs) {
      setNotifications(JSON.parse(cachedNotifs));
    } else {
      const seed = INITIAL_NOTIFICATIONS[currentUserId] || [];
      setNotifications(seed);
      localStorage.setItem(`automail_notifications_${currentUserId}`, JSON.stringify(seed));
    }

    // 5. Onboarding tour state checking
    const tourDone = localStorage.getItem(`automail_tour_done_${currentUserId}`);
    if (!tourDone) {
      // Trigger onboarding tour for new profiles
      setShowTour(true);
    } else {
      setShowTour(false);
    }

  }, [currentUserId]);

  // Handle configuration changes
  const handleChangeConfig = (newConfig: Partial<RegisterTaskConfig>) => {
    const updated = { ...config, ...newConfig };
    setConfig(updated);
    localStorage.setItem(`automail_config_${currentUserId}`, JSON.stringify(updated));
  };

  // Helper names generator to populate the table with realistic records
  const generateRandomEmail = (service: ServiceType, domain: string, format: string) => {
    const firstNames = ['luna', 'kris', 'echo', 'alex', 'zara', 'nova', 'pytee', 'stella', 'felix', 'orion', 'leo', 'max', 'chloe', 'sophia', 'jacob', 'daniel', 'lucas', 'emma', 'william', 'olivia', 'mia', 'zoe', 'ava', 'harper', 'owen', 'liam', 'mason'];
    const lastNames = ['smith', 'jones', 'taylor', 'brown', 'williams', 'wilson', 'davis', 'miller', 'clark', 'lewis', 'walker', 'hall', 'young', 'king', 'wright', 'hill', 'adams', 'baker', 'green', 'carter'];
    const suffix = Math.floor(1000 + Math.random() * 9000);
    
    let name = '';
    if (format === 'ชื่อภาษาอังกฤษ+เลข') {
      name = `${firstNames[Math.floor(Math.random() * firstNames.length)]}${suffix}`;
    } else if (format === 'ชื่อตามพจนานุกรม') {
      name = `${firstNames[Math.floor(Math.random() * firstNames.length)]}.${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    } else { // สุ่ม
      const useDot = Math.random() > 0.5;
      name = useDot 
        ? `${firstNames[Math.floor(Math.random() * firstNames.length)]}.${lastNames[Math.floor(Math.random() * lastNames.length)]}${Math.floor(Math.random() * 99)}`
        : `${firstNames[Math.floor(Math.random() * firstNames.length)]}${suffix}`;
    }

    const domainStr = domain.startsWith('@') ? domain : `@${domain}`;
    return `${name}${domainStr}`;
  };

  // Core Simulation Start Handler
  const handleStartSimulation = () => {
    if (isRunning) return;

    setIsRunning(true);
    setSimProgress(0);
    setSimSuccess(0);
    setSimFail(0);
    setSimPending(config.count);
    setSimTotal(config.count);

    const speedText = 'เลียนแบบธรรมชาติ 2 ชม. / 100 เมล (เฉลี่ย 72 วินาทีต่อบัญชี)';

    // Add starting log
    const startTimestamp = new Date().toTimeString().split(' ')[0];
    const initialLogs: LogEntry[] = [
      {
        id: `sim_log_start_${Date.now()}`,
        timestamp: startTimestamp,
        message: `แคมเปญใหม่เริ่มต้นแล้ว: สมัครบัญชี ${config.targetService} จำนวนเป้าหมาย ${config.count} รายการ (โหมดธรรมชาติ: ${speedText})`,
        type: 'info',
        userId: currentUserId
      },
      ...logs
    ];
    setLogs(initialLogs);

    // Calculate tick time based on speed
    // Set to 6000ms (6 seconds) for optimal UI preview cadence
    const intervalTime = 6000;

    let activeSuccess = 0;
    let activeFail = 0;

    simIntervalRef.current = setInterval(() => {
      const currentTickCount = activeSuccess + activeFail;
      if (currentTickCount >= config.count) {
        // Completed loop
        handleCompleteSimulation(activeSuccess, activeFail);
        return;
      }

      // Simulated Critical Error chance (2% per tick, once we have created at least 2 entries)
      const isCriticalError = currentTickCount >= 2 && Math.random() < 0.02;
      if (isCriticalError) {
        if (simIntervalRef.current) {
          clearInterval(simIntervalRef.current);
          simIntervalRef.current = null;
        }
        setIsRunning(false);
        updateTime();

        const errorMessages = [
          'ตรวจพบระดับการใช้งานสูงสุด: พิกัด Proxy IP ช่วงหลักถูกเซิร์ฟเวอร์เป้าหมายบล็อกชั่วคราว',
          'API Limit Exceeded: เครดิตสำหรับถอดรหัสรูปภาพท้าทาย Captcha บนเซิร์ฟเวอร์หลักหมดลงกะทันหัน',
          'Virtual SIM Error: ไม่สามารถรับหมายเลขโทรศัพท์เสมือนรายใหม่เพื่อทำรายการตรวจสอบ OTP ได้',
          'ระบบตรวจสอบความปลอดภัยขั้นสูง: อุปกรณ์จำลองการคลิกถูกแจ้งพฤติกรรมผิดปกติโดยเซิร์ฟเวอร์เมล'
        ];
        const chosenError = errorMessages[Math.floor(Math.random() * errorMessages.length)];
        const critTimestamp = new Date().toTimeString().split(' ')[0];

        // Logs
        const critLogEntry: LogEntry = {
          id: `log_crit_${Date.now()}`,
          timestamp: critTimestamp,
          message: `ข้อผิดพลาดร้ายแรง (Critical Error): ${chosenError} | ระบบหยุดการทำงานทันทีเพื่อป้องกันความปลอดภัย`,
          type: 'error',
          userId: currentUserId
        };
        setLogs(prev => {
          const updated = [critLogEntry, ...prev];
          localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify(updated));
          return updated;
        });

        // Notifications list
        const critNotif: SystemNotification = {
          id: `notif_crit_${Date.now()}`,
          title: 'ตรวจพบข้อผิดพลาดระบบร้ายแรง',
          message: `${chosenError} (ระบบลงทะเบียนอัตโนมัติยุติการทำงาน)`,
          time: critTimestamp,
          isRead: false,
          userId: currentUserId
        };
        setNotifications(prev => {
          const updated = [critNotif, ...prev];
          localStorage.setItem(`automail_notifications_${currentUserId}`, JSON.stringify(updated));
          return updated;
        });

        // Trigger Browser Notification
        if (config.browserNotification) {
          sendBrowserNotification(
            'ตรวจพบข้อผิดพลาดระบบร้ายแรง (AutoMail Pro)',
            `การลงทะเบียนหยุดทำงาน: ${chosenError}`
          );
        }
        return;
      }

      // 85% success chance
      const isSuccess = Math.random() > 0.15;
      const tickTimestamp = new Date().toTimeString().split(' ')[0];
      const randomMail = generateRandomEmail(config.targetService, config.domain, config.nameFormat);
      const generatedPass = `secret_${Math.floor(Math.random()*900000 + 100000)}`;

      // Update counts
      if (isSuccess) {
        activeSuccess++;
        setSimSuccess(activeSuccess);
      } else {
        activeFail++;
        setSimFail(activeFail);
      }

      const totalDone = activeSuccess + activeFail;
      setSimPending(config.count - totalDone);
      setSimProgress(Math.floor((totalDone / config.count) * 100));

      // Append new Email Record
      const newRecord: EmailRecord = {
        id: `rec_${Date.now()}_${totalDone}`,
        email: randomMail,
        passwordMasked: '••••••••',
        passwordPlain: generatedPass,
        service: config.targetService,
        status: isSuccess ? 'สำเร็จ' : 'ล้มเหลว',
        time: tickTimestamp,
        userId: currentUserId
      };

      setRecords(prev => {
        const updated = [newRecord, ...prev];
        localStorage.setItem(`automail_records_${currentUserId}`, JSON.stringify(updated));
        return updated;
      });

      // Construct Logs
      const newLogs: LogEntry[] = [];
      if (isSuccess) {
        newLogs.push({
          id: `log_${Date.now()}_s`,
          timestamp: tickTimestamp,
          message: `ลงทะเบียนสำเร็จ: ${randomMail} (รหัสผ่านจัดเก็บเข้ารหัสเรียบร้อย)`,
          type: 'success',
          userId: currentUserId
        });

        // SMS or Captcha log variations to make terminal feel extremely realistic
        if (config.captchaSolver && Math.random() > 0.4) {
          newLogs.push({
            id: `log_${Date.now()}_cap`,
            timestamp: tickTimestamp,
            message: `Captcha: ปลดล็อกรูปภาพท้าทายสำเร็จโดย API (ใช้เวลา 0.15s)`,
            type: 'info',
            userId: currentUserId
          });
        }
        if (config.smsVerification && Math.random() > 0.5) {
          newLogs.push({
            id: `log_${Date.now()}_sms`,
            timestamp: tickTimestamp,
            message: `SMS Verification: ได้รับรหัสผ่าน OTP ${Math.floor(Math.random()*900000 + 100000)} บนเบอร์เสมือนส่วนตัว`,
            type: 'info',
            userId: currentUserId
          });
        }
        if (config.useProxy && Math.random() > 0.7) {
          newLogs.push({
            id: `log_${Date.now()}_prox`,
            timestamp: tickTimestamp,
            message: `Proxy Manager: สลับหมายเลข Node และเข้ารหัส IP สำเร็จ`,
            type: 'info',
            userId: currentUserId
          });
        }
      } else {
        newLogs.push({
          id: `log_${Date.now()}_f`,
          timestamp: tickTimestamp,
          message: `ล้มเหลว: การเชื่อมต่อถูกปฏิเสธชั่วคราว (ตรวจพบการสมัครซ้ำจากโหนด Proxy ปลายทาง)`,
          type: 'error',
          userId: currentUserId
        });
      }

      setLogs(prev => {
        const updated = [...newLogs, ...prev];
        localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify(updated));
        return updated;
      });

    }, intervalTime);
  };

  // Simulation Completion Handler
  const handleCompleteSimulation = (finalSuccess: number, finalFail: number) => {
    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    setIsRunning(false);
    updateTime();

    const compTimestamp = new Date().toTimeString().split(' ')[0];

    // Append completion log
    const compLogs: LogEntry[] = [
      {
        id: `log_comp_${Date.now()}`,
        timestamp: compTimestamp,
        message: `เสร็จสิ้นแคมเปญอัตโนมัติ: ดำเนินการครบทั้งสิ้น ${config.count} รายการ (สำเร็จ ${finalSuccess} | ล้มเหลว ${finalFail})`,
        type: 'info',
        userId: currentUserId
      },
      ...logs
    ];
    setLogs(compLogs);
    localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify(compLogs));

    // Append System Notification
    const newNotif: SystemNotification = {
      id: `notif_${Date.now()}`,
      title: 'แผนงานอัตโนมัติเสร็จสมบูรณ์',
      message: `ระบบลงทะเบียน ${config.targetService} ปริมาณ ${config.count} รายการ สำเร็จเรียบร้อยแล้ว (สำเร็จ: ${finalSuccess})`,
      time: compTimestamp,
      isRead: false,
      userId: currentUserId
    };

    setNotifications(prev => {
      const updated = [newNotif, ...prev];
      localStorage.setItem(`automail_notifications_${currentUserId}`, JSON.stringify(updated));
      return updated;
    });

    // Trigger Browser Notification for successful completion
    if (config.browserNotification) {
      sendBrowserNotification(
        'แผนงานอัตโนมัติเสร็จสมบูรณ์ (AutoMail Pro)',
        `ระบบลงทะเบียน ${config.targetService} ปริมาณ ${config.count} รายการ สำเร็จเรียบร้อยแล้ว (สำเร็จ: ${finalSuccess} บัญชี)`
      );
    }

    // Auto export if enabled
    if (config.autoExport) {
      triggerDownload();
    }
  };

  // Stop Simulation
  const handleStopSimulation = () => {
    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
    setIsRunning(false);
    updateTime();

    const stopTimestamp = new Date().toTimeString().split(' ')[0];
    const stopLogs: LogEntry[] = [
      {
        id: `log_stop_${Date.now()}`,
        timestamp: stopTimestamp,
        message: 'ผู้ใช้สั่งหยุดแคมเปญลงทะเบียนอัตโนมัติชั่วคราว',
        type: 'warning',
        userId: currentUserId
      },
      ...logs
    ];
    setLogs(stopLogs);
    localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify(stopLogs));
  };

  // Reset Simulation stats
  const handleResetSimulation = () => {
    if (isRunning) {
      handleStopSimulation();
    }
    setSimProgress(0);
    setSimSuccess(0);
    setSimFail(0);
    setSimPending(0);
    setSimTotal(0);
  };

  // Mock download trigger for export (JSON/CSV data representation)
  const triggerDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `automail_export_${currentUserId}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    // Log the download event
    const expTimestamp = new Date().toTimeString().split(' ')[0];
    const expLogs: LogEntry[] = [
      {
        id: `log_exp_${Date.now()}`,
        timestamp: expTimestamp,
        message: `จัดพิมพ์รายงานและส่งออกไฟล์ข้อมูลอัตโนมัติ: automail_export_${currentUserId}.json ดาวน์โหลดเรียบร้อย`,
        type: 'success',
        userId: currentUserId
      },
      ...logs
    ];
    setLogs(expLogs);
    localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify(expLogs));
  };

  // Loading proxies
  const handleLoadProxy = (proxyText: string) => {
    handleChangeConfig({ proxyText });
    
    const timestamp = new Date().toTimeString().split(' ')[0];
    const lines = proxyText.split('\n').filter(line => line.trim() !== '');
    const proxyLogs: LogEntry[] = [
      {
        id: `log_proxy_load_${Date.now()}`,
        timestamp,
        message: `Proxy Manager: อัปโหลดและตรวจสอบคุณภาพ Proxy สำเร็จเรียบร้อย (${lines.length} โหนด)`,
        type: 'success',
        userId: currentUserId
      },
      ...logs
    ];
    setLogs(proxyLogs);
    localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify(proxyLogs));
  };

  // Clear log history
  const handleClearLogs = () => {
    setLogs([]);
    localStorage.setItem(`automail_logs_${currentUserId}`, JSON.stringify([]));
  };

  // Mark notification read
  const handleMarkNotificationRead = (id: string) => {
    setNotifications(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, isRead: true } : n);
      localStorage.setItem(`automail_notifications_${currentUserId}`, JSON.stringify(updated));
      return updated;
    });
  };

  // Clear notifications
  const handleClearNotifications = () => {
    setNotifications([]);
    localStorage.setItem(`automail_notifications_${currentUserId}`, JSON.stringify([]));
  };

  // Delete individual record row
  const handleDeleteRecord = (id: string) => {
    setRecords(prev => {
      const updated = prev.filter(r => r.id !== id);
      localStorage.setItem(`automail_records_${currentUserId}`, JSON.stringify(updated));
      return updated;
    });
  };

  const handleImportAccountsFromAi = (newRecords: EmailRecord[]) => {
    setRecords(prev => {
      const updated = [...newRecords, ...prev];
      localStorage.setItem(`automail_records_${currentUserId}`, JSON.stringify(updated));
      return updated;
    });
    setLogs(prev => [
      {
        id: `log_ai_${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        message: `[Gemini AI] นำเข้าชุดข้อมูลบัญชีสร้างใหม่จำนวน ${newRecords.length} รายการเข้าสู่ฐานข้อมูลเรียบร้อย`,
        type: 'success',
        userId: currentUserId
      },
      ...prev
    ]);
  };

  // Onboarding completion
  const handleTourComplete = () => {
    setShowTour(false);
    localStorage.setItem(`automail_tour_done_${currentUserId}`, 'true');
  };

  // Manual show tour trigger
  const handleShowTourManual = () => {
    localStorage.removeItem(`automail_tour_done_${currentUserId}`);
    setShowTour(true);
  };


  const handleLogin = (password: string) => {
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex bg-slate-100 text-slate-800 min-h-screen font-sans">
      
      {/* 1. Left Sidebar component */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUser={currentUser}
        onLogout={handleLogout}
        onShowTour={handleShowTourManual}
      />

      {/* 2. Main Work Area Container */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* 2a. Header */}
        <Header 
          activeTab={activeTab}
          currentUser={currentUser}
          notifications={notifications}
          onMarkNotificationRead={handleMarkNotificationRead}
          onClearNotifications={handleClearNotifications}
          onRefresh={updateTime}
          lastUpdateTime={lastUpdateTime}
          onOpenCommandPalette={() => setShowCommandPalette(true)}
          onOpenShortcutsModal={() => setShowShortcutsModal(true)}
          onOpenVoiceAdvisor={() => setShowVoiceAdvisorModal(true)}
        />

        {/* 2b. Scrollable View Container */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10, scale: 0.995 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.995 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              {activeTab === 'dashboard' && (
                <DashboardTab 
                  currentUser={currentUser}
                  config={config}
                  onChangeConfig={handleChangeConfig}
                  records={records}
                  onDeleteRecord={handleDeleteRecord}
                  logs={logs}
                  onClearLogs={handleClearLogs}
                  isRunning={isRunning}
                  onStartSimulation={handleStartSimulation}
                  onStopSimulation={handleStopSimulation}
                  onResetSimulation={handleResetSimulation}
                  simulationProgress={simProgress}
                  simulationSuccessCount={simSuccess}
                  simulationFailCount={simFail}
                  simulationPendingCount={simPending}
                  simulationTotalCount={simTotal}
                  onExportData={triggerDownload}
                  onLoadProxy={handleLoadProxy}
                  notificationPermission={notificationPermission}
                  onRequestNotificationPermission={requestNotificationPermission}
                />
              )}

              {activeTab === 'start' && (
                <StartTab 
                  config={config}
                  onChangeConfig={handleChangeConfig}
                  onStartSimulation={handleStartSimulation}
                  isRunning={isRunning}
                  setActiveTab={setActiveTab}
                />
              )}

              {activeTab === 'running' && (
                <RunningTasksTab 
                  isRunning={isRunning}
                  onStopSimulation={handleStopSimulation}
                  onStartSimulation={handleStartSimulation}
                  simulationProgress={simProgress}
                  simulationSuccessCount={simSuccess}
                  simulationFailCount={simFail}
                  simulationTotalCount={simTotal}
                  config={config}
                />
              )}

              {(activeTab === 'config' || activeTab === 'apikeys' || activeTab === 'proxy' || activeTab === 'captcha') && (
                <SettingsTab 
                  subType={activeTab as 'config' | 'apikeys' | 'proxy' | 'captcha'}
                  config={config}
                  onChangeConfig={handleChangeConfig}
                  onLoadProxy={handleLoadProxy}
                />
              )}

              {activeTab === 'emaildb' && (
                <EmailDbTab 
                  records={records}
                  onDeleteRecord={handleDeleteRecord}
                  onExportData={triggerDownload}
                />
              )}

              {activeTab === 'export' && (
                <div className="max-w-2xl mx-auto bg-white border border-slate-200 p-6 rounded-lg text-slate-800 shadow-sm">
                  <h3 className="font-bold text-sm uppercase tracking-wider font-display mb-2">ส่งออกฐานข้อมูลจำลอง</h3>
                  <p className="text-xs text-slate-500 mb-5">เลือกส่งออกรายการอีเมลพร้อมรหัสผ่านที่จัดเก็บแยกกลุ่ม Tenant ID ปัจจุบัน</p>
                  
                  <div className="flex flex-col gap-3">
                    <button 
                      onClick={triggerDownload}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs py-3 rounded text-center transition-all cursor-pointer shadow-sm"
                    >
                      ดาวน์โหลดข้อมูลทั้งหมดรูปแบบ JSON
                    </button>
                    <button 
                      onClick={() => alert('ไฟล์ CSV กำลังจัดพิมพ์บนเซิร์ฟเวอร์สำรอง')}
                      className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs py-3 rounded text-center transition-all cursor-pointer shadow-sm"
                    >
                      จัดเตรียมรายงานรูปแบบ Excel / CSV
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'logs' && (
                <LogsTab 
                  logs={logs}
                  onClearLogs={handleClearLogs}
                />
              )}

              {activeTab === 'profile' && (
                <ProfileTab 
                  currentUser={currentUser}
                  onUpdateProfile={handleUpdateProfile}
                  onAddProfile={handleAddProfile}
                  onRemoveProfile={handleRemoveProfile}
                  onShowTour={handleShowTourManual}
                />
              )}
              
              {activeTab === 'aitools' && (
                <AiToolsTab 
                  logs={logs} 
                  onImportAccounts={handleImportAccountsFromAi} 
                />
              )}

              {activeTab === 'manual' && (
                <UserManualTab />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* 3. Onboarding Tour Guide Overlay System */}
      {showTour && (
        <OnboardingTour 
          onComplete={handleTourComplete}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      )}

      {/* 4. Scam Warning Modal */}
      {showScamWarning && (
        <ScamWarningModal onClose={() => setShowScamWarning(false)} />
      )}

      {/* 5. Desktop Command Palette (Ctrl+K) */}
      <DesktopCommandPalette
        isOpen={showCommandPalette}
        onClose={() => setShowCommandPalette(false)}
        setActiveTab={setActiveTab}
        isRunning={isRunning}
        onStartSimulation={handleStartSimulation}
        onStopSimulation={handleStopSimulation}
        onRefresh={updateTime}
        onShowShortcuts={() => setShowShortcutsModal(true)}
      />

      {/* 6. PC Keyboard Shortcuts Guide Modal (?) */}
      <KeyboardShortcutsModal
        isOpen={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
      />

      {/* 7. Smart AI Voice Advisor (Audio Output Only) */}
      <SmartVoiceAdvisor
        logs={logs}
        config={config}
        stats={{
          total: simTotal || records.length,
          success: simSuccess || records.filter(r => r.status === 'สำเร็จ').length,
          fail: simFail || records.filter(r => r.status === 'ล้มเหลว').length,
          progress: simProgress
        }}
        activeTab={activeTab}
        isRunning={isRunning}
        isOpenExternal={showVoiceAdvisorModal}
        onCloseExternal={() => setShowVoiceAdvisorModal(false)}
      />
    </div>
  );
}
