import React, { useState, useEffect, ReactNode, ButtonHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  BookOpen, 
  CheckCircle, 
  LogIn, 
  LogOut, 
  LayoutDashboard, 
  User as UserIcon,
  Bell,
  Calendar,
  Clock,
  MapPin,
  QrCode,
  Plus,
  MoreVertical,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { Role, User, Class, AttendanceSession, AttendanceRecord } from './types';
import { MOCK_USERS, MOCK_CLASSES, MOCK_SESSIONS, MOCK_ATTENDANCE } from './mockData';
import { cn, formatDate, formatTime } from './lib/utils';

// --- Shared Components ---

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  ...props 
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'danger' }) => {
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    outline: 'border border-gray-200 text-gray-700 hover:bg-gray-50',
    danger: 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-100'
  };

  return (
    <button 
      className={cn(
        'px-4 py-2 rounded-lg font-medium transition-all active:scale-95 flex items-center justify-center gap-2 text-sm',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

const Card = ({ children, className, ...props }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('bg-white border border-gray-100 rounded-xl shadow-sm p-4', className)} {...props}>
    {children}
  </div>
);

const Badge = ({ children, variant = 'info', className, ...props }: { children: ReactNode; variant?: 'success' | 'warning' | 'info' | 'danger'; className?: string } & React.HTMLAttributes<HTMLSpanElement>) => {
  const variants = {
    success: 'bg-green-50 text-green-700 border-green-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    info: 'bg-blue-50 text-blue-700 border-blue-100',
    danger: 'bg-red-50 text-red-700 border-red-100'
  };
  return (
    <span className={cn('px-2 py-0.5 rounded-full text-xs font-semibold border', variants[variant], className)} {...props}>
      {children}
    </span>
  );
};

// --- Page Components ---

const Login = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
            <CheckCircle className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Sistem Absensi Terpadu</h1>
          <p className="text-gray-500">Silakan login untuk mengakses dashboard</p>
        </div>

        <Card className="p-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                type="email" 
                placeholder="pilih email dari mock data..."
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button 
              className="w-full py-3" 
              onClick={() => {
                const user = MOCK_USERS.find(u => u.email === email);
                if (user) onLogin(user);
                else alert('Gunakan email dari mockData.ts (contoh: admin@school.com, budi@school.com, andi@student.com)');
              }}
            >
              Login Sekarang
            </Button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 text-center">Contoh Akun</p>
            <div className="grid grid-cols-1 gap-2">
              {MOCK_USERS.slice(0, 5).map(u => (
                <button 
                  key={u.id}
                  onClick={() => setEmail(u.email)}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 text-left transition-colors border border-transparent hover:border-gray-100"
                >
                  <img src={u.avatar} className="w-8 h-8 rounded-full bg-gray-100" alt="" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{u.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{u.role} - {u.email}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

// --- Dashboards ---

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="flex items-center gap-4 border-l-4 border-blue-500">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Pengguna</p>
            <p className="text-2xl font-bold">{MOCK_USERS.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 border-l-4 border-emerald-500">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Total Kelas</p>
            <p className="text-2xl font-bold">{MOCK_CLASSES.length}</p>
          </div>
        </Card>
        <Card className="flex items-center gap-4 border-l-4 border-purple-500">
          <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Absensi Hari Ini</p>
            <p className="text-2xl font-bold">12</p>
          </div>
        </Card>
      </div>

      <div className="flex justify-between items-center bg-gray-100/50 p-4 rounded-xl">
        <h2 className="font-bold text-lg">Manajemen Pengguna</h2>
        <Button className="h-9 px-3 text-xs"><Plus className="w-4 h-4" /> Tambah User</Button>
      </div>

      <Card className="overflow-hidden p-0 border-gray-200">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-bottom border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Nama</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_USERS.map(user => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} className="w-8 h-8 rounded-full bg-gray-100" />
                    <div>
                      <div className="font-medium text-gray-900">{user.name}</div>
                      <div className="text-xs text-gray-500">{user.idNumber || '-'}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <Badge variant={user.role === 'admin' ? 'danger' : user.role === 'teacher' ? 'warning' : 'info'}>
                    {user.role}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                <td className="px-6 py-4">
                  <button className="text-gray-400 hover:text-gray-600"><MoreVertical className="w-5 h-5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

const TeacherDashboard = ({ user }: { user: User }) => {
  const myClasses = MOCK_CLASSES.filter(c => c.teacherId === user.id);
  const activeSessions = MOCK_SESSIONS.filter(s => myClasses.some(c => c.id === s.classId) && s.isActive);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Selamat Datang, {user.name}</h2>
          <p className="text-gray-500">Kelola absensi kelas Anda hari ini.</p>
        </div>
        <Button className="h-11"><Plus className="w-5 h-5" /> Buka Sesi Baru</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" /> Sesi Berjalan
          </h3>
          {activeSessions.length > 0 ? (
            activeSessions.map(session => {
              const cls = MOCK_CLASSES.find(c => c.id === session.classId);
              return (
                <Card key={session.id} className="p-6 relative overflow-hidden border-2 border-blue-500 bg-blue-50/10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <Badge variant="success">Sedang Berlangsung</Badge>
                      <h4 className="text-xl font-bold mt-2">{cls?.name}</h4>
                      <p className="text-gray-500 flex items-center gap-1 text-sm mt-1">
                        <Calendar className="w-4 h-4" /> {formatDate(session.date)} • {session.startTime} - {session.endTime}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-gray-400 tracking-widest uppercase">Kode Sesi</p>
                      <p className="text-3xl font-black text-blue-600 tracking-tighter">{session.code}</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button className="bg-white border text-blue-600 hover:bg-white/80">Lihat Daftar Hadir</Button>
                    <Button variant="danger">Tutup Sesi</Button>
                  </div>
                  
                  <QrCode className="absolute -bottom-4 -right-4 w-32 h-32 opacity-5 text-blue-600" />
                </Card>
              );
            })
          ) : (
            <Card className="p-12 text-center border-dashed border-2 bg-gray-50/50">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="text-gray-900 font-bold">Tidak ada sesi aktif</h4>
              <p className="text-gray-500 max-w-xs mx-auto">Klik tombol 'Buka Sesi Baru' untuk memulai absensi mahasiswa.</p>
            </Card>
          )}

          <h3 className="font-bold text-lg flex items-center gap-2 mt-8">
            <BookOpen className="w-5 h-5 text-emerald-500" /> Kelas Anda
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myClasses.map(cls => (
              <Card key={cls.id} className="hover:border-blue-200 transition-all group cursor-pointer">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-blue-500 tracking-wider mb-1 uppercase">{cls.code}</p>
                    <h4 className="font-bold text-gray-900">{cls.name}</h4>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="font-bold text-lg">Aktivitas Terakhir</h3>
          <Card className="p-0">
            <div className="divide-y divide-gray-100">
              {MOCK_ATTENDANCE.slice(0, 4).map(rec => {
                const stu = MOCK_USERS.find(u => u.id === rec.studentId);
                return (
                  <div key={rec.id} className="p-4 flex items-center gap-3">
                    <img src={stu?.avatar} className="w-10 h-10 rounded-full" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{stu?.name}</p>
                      <p className="text-xs text-gray-500">Baru saja absen • {rec.status}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="w-full py-3 text-sm text-blue-600 font-medium hover:bg-gray-50">Laporan Lengkap</button>
          </Card>
        </div>
      </div>
    </div>
  );
};

const StudentDashboard = ({ user }: { user: User }) => {
  const [sessionCode, setSessionCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attendanceHistory] = useState(MOCK_ATTENDANCE.filter(a => a.studentId === user.id));

  const handleAttend = () => {
    if (!sessionCode) return;
    setIsSubmitting(true);
    setTimeout(() => {
      alert('Absensi Berhasil!');
      setIsSubmitting(false);
      setSessionCode('');
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl shadow-blue-200">
        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold mb-2">Halo, {user.name.split(' ')[0]}!</h2>
            <p className="opacity-80">Siap untuk belajar hari ini? Masukkan kode kehadiran dari dosen Anda di bawah.</p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4 w-full md:w-64">
              <input 
                type="text" 
                placeholder="INPUT KODE" 
                className="w-full bg-transparent border-b-2 border-white/30 text-white text-center text-3xl font-black py-2 placeholder:text-white/30 outline-none uppercase"
                value={sessionCode}
                onChange={(e) => setSessionCode(e.target.value)}
              />
              <Button 
                className="w-full mt-4 bg-white text-blue-600 hover:bg-gray-100"
                onClick={handleAttend}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Memproses...' : 'Kirim Kehadiran'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="font-bold text-lg">Jadwal Hari Ini</h3>
          <Card className="p-0 overflow-hidden">
            <div className="divide-y divide-gray-100">
              {MOCK_SESSIONS.map(session => {
                const cls = MOCK_CLASSES.find(c => c.id === session.classId);
                return (
                  <div key={session.id} className="p-4 flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className={cn("p-2 rounded-lg", session.isActive ? "bg-blue-50 text-blue-600" : "bg-gray-50 text-gray-400")}>
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{cls?.name}</p>
                        <p className="text-xs text-gray-500">{session.startTime} - {session.endTime}</p>
                      </div>
                    </div>
                    {session.isActive ? (
                      <Badge variant="success">Berjalan</Badge>
                    ) : (
                      <Badge variant="info">Selesai</Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold text-lg">Kehadiran Saya</h3>
          <div className="grid grid-cols-2 gap-4">
            <Card className="text-center p-6 border-b-4 border-green-500">
              <p className="text-3xl font-black text-gray-900">{attendanceHistory.length + 1}</p>
              <p className="text-xs text-gray-500 font-bold uppercase mt-1 tracking-wider">Hadir</p>
            </Card>
            <Card className="text-center p-6 border-b-4 border-red-500 opacity-60">
              <p className="text-3xl font-black text-gray-900">0</p>
              <p className="text-xs text-gray-500 font-bold uppercase mt-1 tracking-wider">Izin/Alpha</p>
            </Card>
          </div>

          <Card className="p-0">
            <div className="p-4 border-b border-gray-50 font-bold text-sm">Riwayat Terakhir</div>
            <div className="divide-y divide-gray-100">
              {attendanceHistory.length > 0 ? attendanceHistory.map(rec => {
                const session = MOCK_SESSIONS.find(s => s.id === rec.sessionId);
                const cls = MOCK_CLASSES.find(c => c.id === session?.classId);
                return (
                  <div key={rec.id} className="p-4 flex justify-between items-center">
                    <div>
                      <p className="text-sm font-medium">{cls?.name}</p>
                      <p className="text-xs text-gray-400">{formatDate(rec.timestamp)}</p>
                    </div>
                    <Badge variant="success">Hadir</Badge>
                  </div>
                );
              }) : (
                <div className="p-8 text-center text-gray-400 text-sm italic">Belum ada riwayat</div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// --- Main Layout ---

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!currentUser) {
    return <Login onLogin={(user) => setCurrentUser(user)} />;
  }

  const renderDashboard = () => {
    switch (currentUser.role) {
      case 'admin': return <AdminDashboard />;
      case 'teacher': return <TeacherDashboard user={currentUser} />;
      case 'student': return <StudentDashboard user={currentUser} />;
    }
  };

  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'Jadwal', icon: Calendar },
    { label: 'Laporan', icon: BookOpen },
    { label: 'Profil', icon: UserIcon },
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col md:flex-row">
      {/* Mobile Top Nav */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-white z-40 sticky top-0">
        <div className="flex items-center gap-2">
          <CheckCircle className="text-blue-600 w-6 h-6" />
          <span className="font-bold text-lg">Absensi</span>
        </div>
        <button onClick={() => setIsSidebarOpen(true)}><Menu className="w-6 h-6" /></button>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {(isSidebarOpen || window.innerWidth > 768) && (
          <motion.aside 
            initial={window.innerWidth <= 768 ? { x: -300 } : {}}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className={cn(
              "fixed inset-0 z-50 md:relative md:z-10 bg-white border-r border-gray-100 flex flex-col h-screen",
              window.innerWidth <= 768 ? 'w-64' : 'lg:w-72 md:w-20'
            )}
          >
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                  <CheckCircle className="text-white w-6 h-6" />
                </div>
                <div className="hidden lg:block">
                  <h1 className="font-bold leading-none text-gray-900">EduAttendance</h1>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Platform Terintegrasi</p>
                </div>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="md:hidden"><X className="w-6 h-6" /></button>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
              <p className="px-4 text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">Utama</p>
              {navItems.map((item, i) => (
                <button 
                  key={item.label}
                  className={cn(
                    "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group",
                    i === 0 ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", i === 0 ? "text-blue-600" : "text-gray-400 group-hover:text-gray-700")} />
                  <span className="font-medium hidden lg:block">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
              <Card className="bg-gray-50/80 border-none p-3 lg:block hidden">
                <p className="text-xs text-gray-500 mb-2">Login sebagai:</p>
                <div className="flex items-center gap-3">
                  <img src={currentUser.avatar} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="" />
                  <div className="overflow-hidden">
                    <p className="font-bold text-sm text-gray-900 truncate">{currentUser.name}</p>
                    <p className="text-[10px] text-gray-500 capitalize">{currentUser.role}</p>
                  </div>
                </div>
              </Card>
              <button 
                onClick={() => setCurrentUser(null)}
                className="w-full flex items-center justify-center gap-2 mt-4 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-semibold text-sm"
              >
                <LogOut className="w-4 h-4" /> <span className="hidden lg:block">Keluar Sesi</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-x-hidden">
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 md:px-8 h-20 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-gray-900 capitalize">{currentUser.role} Dashboard</h2>
            <p className="text-xs text-gray-500 hidden md:block">Hari ini: {formatDate(new Date().toISOString())}</p>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-gray-100 mx-1"></div>
            <button className="flex items-center gap-2 p-1 pl-1 pr-3 hover:bg-gray-50 rounded-full border border-transparent hover:border-gray-100 transition-all">
              <img src={currentUser.avatar} className="w-8 h-8 rounded-full shadow-sm" />
              <div className="text-left hidden lg:block">
                <p className="text-xs font-bold text-gray-900 leading-none truncate max-w-[100px]">{currentUser.name}</p>
                <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-tight">{currentUser.idNumber || '-'}</p>
              </div>
            </button>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-6xl mx-auto">
          {renderDashboard()}
        </div>
      </main>
    </div>
  );
}
