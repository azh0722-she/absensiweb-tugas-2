import { User, Class, AttendanceSession, AttendanceRecord } from './types';

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Admin Utama', email: 'admin@school.com', role: 'admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' },
  { id: '2', name: 'Dr. Budi Santoso', email: 'budi@school.com', role: 'teacher', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi', idNumber: 'EMP123' },
  { id: '3', name: 'Siti Aminah', email: 'siti@school.com', role: 'teacher', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Siti', idNumber: 'EMP456' },
  { id: '4', name: 'Andi Pratama', email: 'andi@student.com', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andi', idNumber: 'STU001' },
  { id: '5', name: 'Rina Wijaya', email: 'rina@student.com', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rina', idNumber: 'STU002' },
  { id: '6', name: 'Zaki Anwar', email: 'zaki@student.com', role: 'student', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zaki', idNumber: 'STU003' },
];

export const MOCK_CLASSES: Class[] = [
  { id: 'c1', name: 'Matematika Diskrit', code: 'CS101', teacherId: '2' },
  { id: 'c2', name: 'Algoritma & Struktur Data', code: 'CS102', teacherId: '2' },
  { id: 'c3', name: 'Bahasa Inggris', code: 'EN201', teacherId: '3' },
];

export const MOCK_SESSIONS: AttendanceSession[] = [
  { id: 's1', classId: 'c1', date: new Date().toISOString(), startTime: '08:00', endTime: '10:00', isActive: true, code: 'MATH88' },
  { id: 's2', classId: 'c2', date: new Date().toISOString(), startTime: '10:30', endTime: '12:30', isActive: false, code: 'ALGO99' },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: 'r1', sessionId: 's2', studentId: '4', timestamp: new Date().toISOString(), status: 'present' },
  { id: 'r2', sessionId: 's2', studentId: '5', timestamp: new Date().toISOString(), status: 'late' },
];
