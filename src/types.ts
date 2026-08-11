export type ServiceType = 'Gmail (google.com)' | 'Yahoo' | 'Outlook' | 'ProtonMail';

export type NameFormatType = 'สุ่ม (Random)' | 'ชื่อภาษาอังกฤษ+เลข' | 'ชื่อตามพจนานุกรม';

export type RecordStatus = 'สำเร็จ' | 'ล้มเหลว' | 'รอดำเนินการ';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  plan: string;
  expireDate: string;
  avatarColor: string;
  registeredCount: number;
  successCount: number;
  pendingCount: number;
  dbEngine?: string;
  dbHost?: string;
  passwordEncryption?: boolean;
  maskPassword?: boolean;
  webhookUrl?: string;
  exportSchema?: string;
}

export interface RegisterTaskConfig {
  targetService: ServiceType;
  domain: string;
  nameFormat: NameFormatType;
  count: number;
  speed: number; // req/s
  useProxy: boolean;
  captchaSolver: boolean;
  savePassword: boolean;
  smsVerification: boolean;
  autoExport: boolean;
  proxyText: string;
  browserNotification: boolean;
  threads?: number;
  delayMs?: number;
  timeoutSec?: number;
}

export interface EmailRecord {
  id: string;
  email: string;
  passwordMasked: string;
  passwordPlain: string;
  service: ServiceType;
  status: RecordStatus;
  time: string;
  userId: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  userId: string;
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  userId: string;
}

export interface TourStep {
  id: number;
  target: string;
  title: string;
  description: string;
  position: 'top' | 'bottom' | 'left' | 'right' | 'center';
}
