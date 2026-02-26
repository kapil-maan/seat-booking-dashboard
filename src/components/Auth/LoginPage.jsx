import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ALL_EMPLOYEES } from '../../utils/seatData';
import { Building2, Users, ChevronDown, LogIn, Monitor } from 'lucide-react';

const LoginPage = () => {
  const { login } = useApp();
  const [selectedEmployee, setSelectedEmployee] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogin = () => {
    const emp = ALL_EMPLOYEES.find(e => e.id === selectedEmployee);
    if (emp) {
      login(emp);
    }
  };

  const selectedEmp = ALL_EMPLOYEES.find(e => e.id === selectedEmployee);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full opacity-20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-200 rounded-full opacity-20 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4 shadow-lg shadow-primary-200">
            <Monitor className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Seat Booking Dashboard</h1>
          <p className="text-slate-500 mt-1">Sign in to manage your workspace</p>
        </div>

        {/* Login Card */}
        <div className="card p-8">
          <div className="space-y-6">
            {/* Info Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-primary-50 rounded-lg p-3 text-center">
                <Building2 className="w-5 h-5 text-primary-600 mx-auto mb-1" />
                <p className="text-xs text-primary-600 font-medium">50 Seats</p>
                <p className="text-[10px] text-primary-400">40 Fixed + 10 Floater</p>
              </div>
              <div className="bg-emerald-50 rounded-lg p-3 text-center">
                <Users className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
                <p className="text-xs text-emerald-600 font-medium">80 Employees</p>
                <p className="text-[10px] text-emerald-400">10 Squads × 8 Members</p>
              </div>
            </div>

            {/* Employee Selector */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Select Your Profile
              </label>
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-lg px-4 py-3 text-left hover:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                >
                  {selectedEmp ? (
                    <div>
                      <p className="text-sm font-medium text-slate-800">{selectedEmp.name}</p>
                      <p className="text-xs text-slate-400">
                        Squad {selectedEmp.squad} · Batch {selectedEmp.batch}
                      </p>
                    </div>
                  ) : (
                    <span className="text-sm text-slate-400">Choose an employee...</span>
                  )}
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto scrollbar-thin">
                    {ALL_EMPLOYEES.slice(0, 20).map((emp) => (
                      <button
                        key={emp.id}
                        onClick={() => {
                          setSelectedEmployee(emp.id);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-left hover:bg-slate-50 transition-colors ${
                          selectedEmployee === emp.id ? 'bg-primary-50' : ''
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-slate-700">{emp.name}</p>
                          <p className="text-xs text-slate-400">
                            Squad {emp.squad} · Member {emp.memberNumber}
                          </p>
                        </div>
                        <span className={`badge ${emp.batch === 1 ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                          Batch {emp.batch}
                        </span>
                      </button>
                    ))}
                    <div className="px-4 py-2 text-xs text-slate-400 border-t">
                      Showing first 20 employees for demo
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Selected Employee Info */}
            {selectedEmp && (
              <div className="bg-slate-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Employee ID</span>
                  <span className="font-medium text-slate-700">{selectedEmp.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Squad</span>
                  <span className="font-medium text-slate-700">{selectedEmp.squad}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Batch</span>
                  <span className={`font-medium ${selectedEmp.batch === 1 ? 'text-blue-600' : 'text-purple-600'}`}>
                    Batch {selectedEmp.batch}
                  </span>
                </div>
              </div>
            )}

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={!selectedEmployee}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedEmployee
                  ? 'btn-primary'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              <LogIn className="w-4 h-4" />
              Sign In to Dashboard
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-6">
          Seat Booking System v1.0 · Workspace Management
        </p>
      </div>
    </div>
  );
};

export default LoginPage;