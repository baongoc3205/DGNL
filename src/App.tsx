import { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { Users, UserCircle, Search, Briefcase, LayoutDashboard, Mail, Calendar, ChevronRight, Phone, MapPin } from 'lucide-react';

// Định nghĩa kiểu dữ liệu cho nhân viên
type Employee = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  department: string;
  joinDate: string;
  status: 'Active' | 'On Leave' | 'Inactive';
  avatar: string;
  stats: {
    subject: string;
    score: number;
    fullMark: number;
  }[];
};

// Hàm sinh dữ liệu mẫu (Thang điểm 5)
const generateMockEmployees = (): Employee[] => {
  const departments = ['Khối Công nghệ', 'Khối Marketing', 'Khối Sản phẩm', 'Khối Dịch vụ', 'Khối Nhân sự'];
  const roles = [
    'Lập trình viên Frontend', 'Lập trình viên Backend', 'Chuyên viên Marketing', 
    'Quản lý Dự án', 'Chăm sóc Khách hàng', 'Chuyên viên Tuyển dụng', 'UI/UX Designer', 'DevOps Engineer'
  ];
  const addresses = [
    'Quận 1, TP. HCM', 'Quận Cầu Giấy, Hà Nội', 'Quận Hải Châu, Đà Nẵng', 
    'Quận 7, TP. HCM', 'Quận Đống Đa, Hà Nội', 'Thủ Đức, TP. HCM', 'Quận 3, TP. HCM'
  ];
  
  const employees: Employee[] = [];
  
  for (let i = 1; i <= 20; i++) {
    const id = `EMP${String(i).padStart(3, '0')}`;
    const firstNames = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng'];
    const middleNames = ['Văn', 'Thị', 'Hoàng', 'Minh', 'Thanh', 'Ngọc', 'Hải', 'Gia'];
    const lastNames = ['An', 'Bình', 'Châu', 'Dũng', 'Giang', 'Hà', 'Khang', 'Linh', 'My', 'Nam', 'Phong', 'Quyên'];
    
    const name = `${firstNames[i % firstNames.length]} ${middleNames[i % middleNames.length]} ${lastNames[i % lastNames.length]}`;
    const emailPrefix = `${lastNames[i % lastNames.length].toLowerCase()}.${firstNames[i % firstNames.length].toLowerCase()}`;
    
    employees.push({
      id,
      name,
      email: `${emailPrefix}@company.com`,
      phone: `09${Math.floor(Math.random() * 8 + 1)}${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
      address: addresses[i % addresses.length],
      role: roles[i % roles.length],
      department: departments[i % departments.length],
      joinDate: `202${Math.floor(Math.random() * 4) + 1}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      status: Math.random() > 0.8 ? (Math.random() > 0.5 ? 'On Leave' : 'Inactive') : 'Active',
      avatar: `https://i.pravatar.cc/150?u=${id}`,
      stats: [
        { subject: '1', score: Number((Math.random() * 2 + 3).toFixed(1)), fullMark: 5 }, // 3.0 - 5.0
        { subject: '2', score: Number((Math.random() * 2 + 3).toFixed(1)), fullMark: 5 },
        { subject: '3', score: Number((Math.random() * 2 + 3).toFixed(1)), fullMark: 5 },
        { subject: '4', score: Number((Math.random() * 2 + 3).toFixed(1)), fullMark: 5 },
        { subject: '5', score: Number((Math.random() * 2 + 3).toFixed(1)), fullMark: 5 },
      ],
    });
  }
  return employees;
};

const mockEmployees = generateMockEmployees();

type ViewState = 'dashboard' | 'employee_detail';

export default function App() {
  const [employees] = useState<Employee[]>(mockEmployees);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [selectedEmpId, setSelectedEmpId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedEmployee = employees.find((emp) => emp.id === selectedEmpId);

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    emp.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectEmployee = (id: string) => {
    setSelectedEmpId(id);
    setCurrentView('employee_detail');
  };

  const handleGoToDashboard = () => {
    setSelectedEmpId(null);
    setCurrentView('dashboard');
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-gray-200 flex flex-col shadow-sm z-10">
        <div className="p-6 border-b border-gray-200 bg-indigo-50/50">
          <h1 className="text-xl font-bold flex items-center gap-2 text-indigo-800">
            <Users className="w-6 h-6 text-indigo-600" />
            Đánh Giá Năng Lực
          </h1>
          <p className="text-sm text-gray-500 mt-2">Hệ thống quản lý chỉ số nhân sự</p>
        </div>

        <div className="p-4">
          <button
            onClick={handleGoToDashboard}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              currentView === 'dashboard'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            Về Dashboard
          </button>
        </div>

        <div className="px-4 pb-2">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Danh sách nhân viên</h2>
          <div className="relative mb-4">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-gray-50"
              placeholder="Tìm tên, mã, bộ phận..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-4">
          <ul className="space-y-1">
            {filteredEmployees.map((emp) => (
              <li key={emp.id}>
                <button
                  onClick={() => handleSelectEmployee(emp.id)}
                  className={`w-full text-left px-3 py-3 rounded-lg hover:bg-indigo-50 transition-all flex items-center gap-3 ${
                    selectedEmpId === emp.id && currentView === 'employee_detail'
                      ? 'bg-indigo-50 border ring-1 ring-indigo-200'
                      : 'border border-transparent'
                  }`}
                >
                  <img
                    src={emp.avatar}
                    alt={emp.name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-200 shadow-sm"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${selectedEmpId === emp.id && currentView === 'employee_detail' ? 'text-indigo-700' : 'text-gray-900'}`}>
                      {emp.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">{emp.role}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${selectedEmpId === emp.id && currentView === 'employee_detail' ? 'text-indigo-500' : 'text-gray-300'}`} />
                </button>
              </li>
            ))}
            {filteredEmployees.length === 0 && (
              <li className="px-4 py-8 text-center text-gray-500 text-sm bg-gray-50 rounded-lg border border-dashed border-gray-200">
                Không tìm thấy nhân viên nào.
              </li>
            )}
          </ul>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col bg-slate-50/50 ${currentView === 'dashboard' ? 'overflow-y-auto p-8' : 'p-6 overflow-hidden'}`}>
        
        {/* DASHBOARD VIEW */}
        {currentView === 'dashboard' && (
          <div className="max-w-6xl mx-auto animate-in fade-in duration-500 slide-in-from-bottom-4 w-full">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard Quản Lý</h2>
              <p className="text-gray-500 mt-2">Tổng quan năng lực và danh sách nhân sự trong công ty.</p>
            </div>

            {/* Thống kê nhanh */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Tổng nhân viên</p>
                    <p className="text-2xl font-bold text-gray-900">{employees.length}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Đang hoạt động</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {employees.filter(e => e.status === 'Active').length}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
                    <LayoutDashboard className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Kỳ đánh giá hiện tại</p>
                    <p className="text-2xl font-bold text-gray-900">Q2/2026</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bảng danh sách nhân viên */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-200 bg-gray-50/50">
                <h3 className="text-lg font-semibold text-gray-800">Thông tin cá nhân & Bảng điểm trung bình</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 whitespace-nowrap">
                      <th className="px-4 py-4 font-medium">Nhân viên</th>
                      <th className="px-4 py-4 font-medium">Mã NV</th>
                      <th className="px-4 py-4 font-medium">Bộ phận</th>
                      <th className="px-4 py-4 font-medium">Liên hệ</th>
                      <th className="px-4 py-4 font-medium">Địa chỉ</th>
                      <th className="px-4 py-4 font-medium text-center">Trạng thái</th>
                      <th className="px-4 py-4 font-medium text-center">Điểm TB (1-5)</th>
                      <th className="px-4 py-4 text-right font-medium">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredEmployees.map((emp) => {
                      const avgScore = (emp.stats.reduce((acc, curr) => acc + curr.score, 0) / emp.stats.length).toFixed(1);
                      return (
                        <tr 
                          key={emp.id} 
                          className="hover:bg-gray-50 transition-colors cursor-pointer group"
                          onClick={() => handleSelectEmployee(emp.id)}
                        >
                          <td className="px-4 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <img src={emp.avatar} alt="" className="w-10 h-10 rounded-full border border-gray-200 shadow-sm" />
                              <div className="min-w-0">
                                <p className="font-medium text-gray-900 truncate">{emp.name}</p>
                                <p className="text-xs text-gray-500 truncate mt-0.5">Tham gia: {new Date(emp.joinDate).toLocaleDateString('vi-VN')}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-600 font-mono whitespace-nowrap">{emp.id}</td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <p className="text-sm text-gray-900 truncate max-w-[150px]">{emp.department}</p>
                            <p className="text-xs text-gray-500 truncate max-w-[150px] mt-0.5">{emp.role}</p>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap">
                            <p className="text-sm text-gray-900 truncate">{emp.email}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{emp.phone}</p>
                          </td>
                          <td className="px-4 py-4 text-sm text-gray-600 truncate max-w-[150px]">{emp.address}</td>
                          <td className="px-4 py-4 text-center whitespace-nowrap">
                            <span className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-xs font-medium w-24 ${
                              emp.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 
                              emp.status === 'On Leave' ? 'bg-amber-100 text-amber-800' : 
                              'bg-rose-100 text-rose-800'
                            }`}>
                              {emp.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-center whitespace-nowrap">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
                              {avgScore}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-right whitespace-nowrap">
                            <button 
                              className="text-indigo-600 hover:text-indigo-900 text-sm font-medium bg-white px-3 py-1.5 rounded border border-indigo-200 hover:bg-indigo-50 transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSelectEmployee(emp.id);
                              }}
                            >
                              Xem chi tiết
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredEmployees.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                          Không có dữ liệu phù hợp với tìm kiếm của bạn.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* EMPLOYEE DETAIL VIEW */}
        {currentView === 'employee_detail' && selectedEmployee && (
          <div className="max-w-6xl w-full mx-auto h-full flex flex-col animate-in fade-in duration-500 slide-in-from-right-8">
            <div className="flex items-center gap-4 mb-4 shrink-0">
              <button 
                onClick={handleGoToDashboard}
                className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors shadow-sm"
                title="Quay lại Dashboard"
              >
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Hồ sơ Năng lực</h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-gray-500">Chi tiết nhân sự:</span>
                  <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10">
                    Kỳ đánh giá: Q2/2026
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
              {/* Cột trái: Thông tin nhân viên */}
              <div className="lg:w-5/12 flex flex-col gap-4 overflow-y-auto pr-2 pb-2">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 border-t-4 border-t-indigo-500 p-5 flex flex-col relative shrink-0">
                  <div className="flex items-center gap-4 relative z-10">
                    <img
                      src={selectedEmployee.avatar}
                      alt={selectedEmployee.name}
                      className="w-16 h-16 rounded-full object-cover outline outline-4 outline-indigo-50 shadow-sm shrink-0"
                    />
                    <div className="flex flex-col justify-center gap-1.5">
                      <h3 className="text-xl font-bold text-gray-900 leading-tight">
                        {selectedEmployee.name}
                      </h3>
                      <div className="flex">
                        <span className="text-indigo-700 font-semibold text-[11px] bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-100 shadow-sm">
                          Mã NV: {selectedEmployee.id}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mt-4 z-10 w-full">
                    <div className="flex items-start gap-2 text-sm text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100 shadow-sm col-span-1">
                      <Briefcase className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Chức vụ</p>
                        <span className="font-semibold text-gray-900 text-xs block truncate" title={selectedEmployee.role}>{selectedEmployee.role}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100 shadow-sm col-span-1">
                      <Users className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Phòng ban</p>
                        <span className="font-semibold text-gray-900 text-xs block truncate" title={selectedEmployee.department}>{selectedEmployee.department}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100 shadow-sm col-span-2">
                      <Mail className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Email</p>
                        <span className="font-semibold text-gray-900 text-xs block truncate" title={selectedEmployee.email}>{selectedEmployee.email}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100 shadow-sm col-span-1">
                      <Phone className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Số điện thoại</p>
                        <span className="font-semibold text-gray-900 text-xs">{selectedEmployee.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100 shadow-sm col-span-1">
                      <Calendar className="w-4 h-4 text-purple-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Ngày gia nhập</p>
                        <span className="font-semibold text-gray-900 text-xs">{new Date(selectedEmployee.joinDate).toLocaleDateString('vi-VN')}</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 text-sm text-gray-700 bg-gray-50 p-2.5 rounded-xl border border-gray-100 shadow-sm col-span-2">
                      <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Địa chỉ</p>
                        <span className="font-semibold text-gray-900 text-xs block truncate" title={selectedEmployee.address}>{selectedEmployee.address}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 flex flex-col shrink-0">
                  <h4 className="text-[11px] font-bold text-gray-400 mb-3 tracking-wider uppercase">Điểm thành phần (Thang 5)</h4>
                  <ul className="space-y-2">
                    {selectedEmployee.stats.map((stat, idx) => (
                      <li key={idx} className="flex justify-between items-center text-sm group">
                        <span className="text-gray-600 font-medium text-xs group-hover:text-indigo-600 transition-colors">
                          Mục tiêu chỉ số {stat.subject}
                        </span>
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-500 rounded-full transition-all duration-500" 
                              style={{ width: `${(stat.score / stat.fullMark) * 100}%` }}
                            ></div>
                          </div>
                          <span className="font-bold text-gray-900 w-6 text-right block text-sm">{stat.score}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="font-semibold text-indigo-900 text-sm">Điểm Trung Bình</span>
                    <span className="text-xl font-black text-indigo-700">
                      {(selectedEmployee.stats.reduce((acc, curr) => acc + curr.score, 0) / selectedEmployee.stats.length).toFixed(1)} <span className="text-xs font-medium text-indigo-400">/ 5</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Cột phải: Biểu đồ Radar */}
              <div className="lg:w-7/12 bg-gradient-to-br from-[#1e293b] to-[#0f172a] rounded-2xl shadow-xl p-6 relative overflow-hidden flex flex-col border border-slate-700/60 flex-1">
                <div className="flex justify-between items-start mb-2 relative z-10 shrink-0">
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">Phân tích Năng lực Đa chiều</h3>
                    <p className="text-slate-400 text-xs mt-1">Biểu diễn dưới dạng Radar Chart (thang điểm 1-5)</p>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-1 rounded-full border border-slate-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.6)]"></span>
                    <span className="text-slate-300 text-[10px] font-medium uppercase tracking-wider">Live View</span>
                  </div>
                </div>
                
                <div className="flex-1 w-full flex items-center justify-center relative z-10 mt-2 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={selectedEmployee.stats}>
                      <PolarGrid stroke="#334155" strokeDasharray="4 4" />
                      <PolarAngleAxis 
                        dataKey="subject" 
                        tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600, fontFamily: 'monospace' }} 
                      />
                      <PolarRadiusAxis 
                        angle={90} 
                        domain={[0, 5]} 
                        tick={{ fill: '#64748b', fontSize: 10 }} 
                        tickCount={6}
                        axisLine={false} 
                      />
                      <Radar
                        name="Điểm số (Thang 5)"
                        dataKey="score"
                        stroke="#fbbf24"
                        strokeWidth={2}
                        fill="#fbbf24"
                        fillOpacity={0.4}
                        activeDot={{ r: 5, fill: '#fbbf24', stroke: '#fff', strokeWidth: 1.5 }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                {/* Trang trí background giống hình mẫu */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_rgba(79,70,229,0.15)_0%,_transparent_60%)]"></div>
                  <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}