import { UserProfile, EmailRecord, LogEntry, SystemNotification, RegisterTaskConfig } from '../types';

export const USER_PROFILES: UserProfile[] = [
  {
    id: 'user_da',
    name: 'DA - Danny Adams',
    email: 'ake7142m@gmail.com',
    plan: 'Pro Plan',
    expireDate: '30/12/2025',
    avatarColor: 'bg-indigo-600',
    registeredCount: 12847,
    successCount: 11203,
    pendingCount: 1124,
    dbEngine: 'Isolated Sandbox (Local Web Storage)',
    dbHost: 'localhost:localstorage',
    passwordEncryption: true,
    maskPassword: false,
    webhookUrl: 'https://api.automailpro.com/v1/webhooks/da',
    exportSchema: 'Standard (Email, Password, Service)'
  },
  {
    id: 'user_jd',
    name: 'JD - John Doe',
    email: 'john.doe@example.com',
    plan: 'Basic Plan',
    expireDate: '15/10/2025',
    avatarColor: 'bg-emerald-600',
    registeredCount: 4210,
    successCount: 3820,
    pendingCount: 250,
    dbEngine: 'Isolated Sandbox (Local Web Storage)',
    dbHost: 'localhost:localstorage',
    passwordEncryption: false,
    maskPassword: true,
    webhookUrl: '',
    exportSchema: 'Standard (Email, Password, Service)'
  },
  {
    id: 'user_mk',
    name: 'MK - Mary Key',
    email: 'mary.k@example.com',
    plan: 'Enterprise Plan',
    expireDate: '01/01/2027',
    avatarColor: 'bg-amber-600',
    registeredCount: 89430,
    successCount: 84210,
    pendingCount: 3200,
    dbEngine: 'Shared PostgreSQL Server (Multi-Tenant)',
    dbHost: 'postgresql-primary.internal:5432/automail_prod',
    passwordEncryption: true,
    maskPassword: false,
    webhookUrl: 'https://discord.com/api/webhooks/99218321/mk-automail',
    exportSchema: 'Detailed (Email, Password, Proxy IP, Timestamp, Tenant)'
  }
];

export const DEFAULT_CONFIGS: Record<string, RegisterTaskConfig> = {
  user_da: {
    targetService: 'Gmail (google.com)',
    domain: '@gmail.com',
    nameFormat: 'สุ่ม (Random)',
    count: 100,
    speed: 0.013888,
    useProxy: true,
    captchaSolver: true,
    savePassword: true,
    smsVerification: false,
    autoExport: true,
    proxyText: '192.168.1.1:8080:user:pass\n10.0.0.1:3128\n172.16.0.4:8000:admin:secret123',
    browserNotification: true
  },
  user_jd: {
    targetService: 'Outlook',
    domain: '@outlook.com',
    nameFormat: 'ชื่อภาษาอังกฤษ+เลข',
    count: 50,
    speed: 0.013888,
    useProxy: false,
    captchaSolver: true,
    savePassword: true,
    smsVerification: false,
    autoExport: false,
    proxyText: '',
    browserNotification: true
  },
  user_mk: {
    targetService: 'Yahoo',
    domain: '@yahoo.com',
    nameFormat: 'ชื่อตามพจนานุกรม',
    count: 500,
    speed: 0.013888,
    useProxy: true,
    captchaSolver: true,
    savePassword: true,
    smsVerification: true,
    autoExport: true,
    proxyText: '203.0.113.10:8080:user1:p@ss\n198.51.100.45:3128\n12.34.56.78:9000:proxyman:secr3t',
    browserNotification: true
  }
};

export const INITIAL_RECORDS: Record<string, EmailRecord[]> = {
  user_da: [
    { id: 'da_1', email: 'luna3297@gmail.com', passwordMasked: '••••••••', passwordPlain: 'pass3297luna', service: 'Yahoo', status: 'สำเร็จ', time: '14:42:57', userId: 'user_da' },
    { id: 'da_2', email: 'kris8972@gmail.com', passwordMasked: '••••••••', passwordPlain: 'krisSecret99', service: 'Outlook', status: 'สำเร็จ', time: '14:42:57', userId: 'user_da' },
    { id: 'da_3', email: 'echo803@gmail.com', passwordMasked: '••••••••', passwordPlain: 'echo803pass', service: 'Outlook', status: 'ล้มเหลว', time: '14:42:56', userId: 'user_da' },
    { id: 'da_4', email: 'alex5275@gmail.com', passwordMasked: '••••••••', passwordPlain: 'alex5275secure', service: 'Gmail (google.com)', status: 'สำเร็จ', time: '14:42:56', userId: 'user_da' },
    { id: 'da_5', email: 'zara3087@gmail.com', passwordMasked: '••••••••', passwordPlain: 'zara3087!', service: 'Yahoo', status: 'สำเร็จ', time: '14:42:55', userId: 'user_da' },
    { id: 'da_6', email: 'nova8381@gmail.com', passwordMasked: '••••••••', passwordPlain: 'nova8381pw', service: 'Outlook', status: 'สำเร็จ', time: '14:42:55', userId: 'user_da' },
    { id: 'da_7', email: 'echo3292@gmail.com', passwordMasked: '••••••••', passwordPlain: 'echo3292pw', service: 'ProtonMail', status: 'ล้มเหลว', time: '14:42:55', userId: 'user_da' },
    { id: 'da_8', email: 'zara4035@gmail.com', passwordMasked: '••••••••', passwordPlain: 'zara4035pass', service: 'Outlook', status: 'สำเร็จ', time: '14:42:53', userId: 'user_da' }
  ],
  user_jd: [
    { id: 'jd_1', email: 'john99@outlook.com', passwordMasked: '••••••••', passwordPlain: 'johnSecure1', service: 'Outlook', status: 'สำเร็จ', time: '10:15:22', userId: 'user_jd' },
    { id: 'jd_2', email: 'alice88@outlook.com', passwordMasked: '••••••••', passwordPlain: 'alice88key', service: 'Outlook', status: 'สำเร็จ', time: '10:15:10', userId: 'user_jd' },
    { id: 'jd_3', email: 'bob44@outlook.com', passwordMasked: '••••••••', passwordPlain: 'bob44pass', service: 'Outlook', status: 'ล้มเหลว', time: '10:14:58', userId: 'user_jd' }
  ],
  user_mk: [
    { id: 'mk_1', email: 'alpha.runner@yahoo.com', passwordMasked: '••••••••', passwordPlain: 'alphaRun99', service: 'Yahoo', status: 'สำเร็จ', time: '09:01:45', userId: 'user_mk' },
    { id: 'mk_2', email: 'bravo.stay@yahoo.com', passwordMasked: '••••••••', passwordPlain: 'bravoStay!', service: 'Yahoo', status: 'สำเร็จ', time: '09:01:22', userId: 'user_mk' }
  ]
};

export const INITIAL_LOGS: Record<string, LogEntry[]> = {
  user_da: [
    { id: 'log_da_1', timestamp: '14:42:38', message: 'Captcha Solver (2Captcha): ตรวจสอบการตอบสนอง 0.2s', type: 'info', userId: 'user_da' },
    { id: 'log_da_2', timestamp: '14:42:48', message: 'ลงทะเบียนสำเร็จ: kris54600@gmail.com - กำลังรอข้อมูลยืนยัน...', type: 'success', userId: 'user_da' },
    { id: 'log_da_3', timestamp: '14:42:49', message: 'Retry attempt #1 สำหรับ: echo76688@gmail.com (สาเหตุ: การเชื่อมต่อหมดเวลา)', type: 'warning', userId: 'user_da' },
    { id: 'log_da_4', timestamp: '14:42:51', message: 'Retry attempt #2 สำหรับ: echo96600@gmail.com (กำลังเปลี่ยนโหนด Proxy)', type: 'warning', userId: 'user_da' },
    { id: 'log_da_5', timestamp: '14:42:52', message: 'ลงทะเบียนสำเร็จ: echo75322@gmail.com ผ่านเซิร์ฟเวอร์สำรอง', type: 'success', userId: 'user_da' },
    { id: 'log_da_6', timestamp: '14:42:53', message: 'ล้มเหลว: IP ถูกบล็อกชั่วคราว (Proxy Node: 36.150.27.1:8080)', type: 'error', userId: 'user_da' },
    { id: 'log_da_7', timestamp: '14:42:55', message: 'ลงทะเบียนสำเร็จ: pytee8625@gmail.com เข้ารหัสและจัดเก็บเรียบร้อย', type: 'success', userId: 'user_da' },
    { id: 'log_da_8', timestamp: '14:42:57', message: 'สรุปการทำงานชั่วคราว: ลงทะเบียนสำเร็จ 86 บัญชี | ล้มเหลว 14 บัญชี', type: 'info', userId: 'user_da' }
  ],
  user_jd: [
    { id: 'log_jd_1', timestamp: '10:14:00', message: 'ระบบเปิดใช้งานสำหรับ John Doe', type: 'info', userId: 'user_jd' },
    { id: 'log_jd_2', timestamp: '10:14:58', message: 'ล้มเหลว: ไม่พบการตอบกลับจากเซิร์ฟเวอร์เมล @outlook.com', type: 'error', userId: 'user_jd' },
    { id: 'log_jd_3', timestamp: '10:15:10', message: 'ลงทะเบียนสำเร็จ: alice88@outlook.com', type: 'success', userId: 'user_jd' }
  ],
  user_mk: [
    { id: 'log_mk_1', timestamp: '09:00:01', message: 'Enterprise Pipeline เริ่มทำงานเชื่อมต่อฐานข้อมูลหลัก', type: 'info', userId: 'user_mk' },
    { id: 'log_mk_2', timestamp: '09:01:22', message: 'ลงทะเบียนสำเร็จ: bravo.stay@yahoo.com (ยืนยัน OTP เรียบร้อย)', type: 'success', userId: 'user_mk' }
  ]
};

export const INITIAL_NOTIFICATIONS: Record<string, SystemNotification[]> = {
  user_da: [
    { id: 'notif_da_1', title: 'การลงทะเบียนเสร็จสิ้น', message: 'การทำงานลงทะเบียนอัตโนมัติ 100 รายการ สำเร็จเรียบร้อยแล้ว!', time: '14:43:00', isRead: false, userId: 'user_da' },
    { id: 'notif_da_2', title: 'แจ้งเตือนระบบ Proxy', message: 'ตรวจพบ Proxy หลุดการเชื่อมต่อ 2 โหนด ระบบสลับเป็นโหนดหลักอัตโนมัติ', time: '14:41:15', isRead: false, userId: 'user_da' },
    { id: 'notif_da_3', title: 'อัปเดตแพ็กเกจ', message: 'Pro Plan ของคุณจะหมดอายุในวันที่ 30/12/2025 กรุณาตรวจสอบการตั้งค่าชำระเงิน', time: '10:00:00', isRead: true, userId: 'user_da' }
  ],
  user_jd: [
    { id: 'notif_jd_1', title: 'ยินดีต้อนรับ', message: 'ยินดีต้อนรับสู่ AutoMail Pro เริ่มตั้งค่าบัญชีครั้งแรกเพื่อทำงานอัตโนมัติ', time: '10:00:00', isRead: false, userId: 'user_jd' }
  ],
  user_mk: [
    { id: 'notif_mk_1', title: 'โควตาใช้งาน', message: 'ความเร็วเซิร์ฟเวอร์แบบ Enterprise ทำงานด้วยประสิทธิภาพสูงสุด', time: '08:50:00', isRead: false, userId: 'user_mk' }
  ]
};
