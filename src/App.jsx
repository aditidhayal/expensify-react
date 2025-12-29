import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Wallet, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  Receipt, 
  ShieldCheck,
  ArrowUpRight,
  ArrowDownLeft,
  Bell,
  Users,
  Search,
  FileText,
  Clock,
  ChevronRight,
  AlertCircle,
  Menu,
  X,
  History,
  Settings,
  Wifi,
  Battery,
  Signal,
  Eye,
  Download,
  Filter,
  PieChart,
  ChevronLeft,
  Camera,
  MapPin,
  Store,
  Calendar,
  IndianRupee,
  Send,
  ClipboardCheck,
  CreditCard,
  Banknote,
  Loader2,
  Zap,
  ShieldAlert,
  Smartphone
} from 'lucide-react';

// ==========================================
// 1. UTILS & CONSTANTS (src/utils/...)
// ==========================================

const formatCurrency = (val) => "₹" + Number(val).toLocaleString('en-IN');

const EMPLOYEES = [
  { id: 'u1', name: 'Rajesh Kumar', email: 'rajesh@company.in', role: 'employee', avatar: 'RK' },
  { id: 'u2', name: 'Suman Patil', email: 'suman@company.in', role: 'employee', avatar: 'SP' },
];

// ==========================================
// 2. SHARED UI COMPONENTS (src/components/ui/...)
// ==========================================

const Badge = ({ status, isSuspicious, autoApproved }) => {
  const styles = {
    approved: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    paid: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    pending: 'bg-amber-50 text-amber-600 border-amber-100',
    requested: 'bg-blue-50 text-blue-600 border-blue-100',
    accepted: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    rejected: 'bg-rose-50 text-rose-600 border-rose-100',
  };
  return (
    <div className="flex items-center gap-1.5">
      <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black border uppercase ${styles[status] || 'bg-slate-50 text-slate-500 border-slate-100'}`}>
          {status}
      </span>
      {autoApproved && <Zap size={10} className="text-amber-500 fill-amber-500" />}
      {isSuspicious && <ShieldAlert size={12} className="text-rose-600" />}
    </div>
  );
};

const NavButton = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center gap-1 w-16 transition-all ${active ? 'text-slate-900' : 'text-slate-300'}`}
  >
    <div className={`transition-transform duration-300 ${active ? 'scale-110 -translate-y-0.5' : ''}`}>
      {icon}
    </div>
    <span className="text-[8px] font-black uppercase tracking-widest">{label}</span>
    {active && <div className="w-1 h-1 bg-slate-900 rounded-full mt-1"></div>}
  </button>
);

// ==========================================
// 3. LAYOUT COMPONENTS (src/components/layout/...)
// ==========================================

const IPhoneFrame = ({ children }) => (
  <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4 font-sans select-none">
    <div className="relative w-[375px] h-[812px] bg-slate-50 rounded-[55px] shadow-[0_0_0_12px_#1e293b,0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col">
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-7 bg-slate-900 rounded-full z-[100] flex items-center justify-center">
        <div className="w-1 h-1 bg-indigo-500 rounded-full ml-auto mr-4 opacity-50 animate-pulse"></div>
      </div>
      <div className="flex justify-between items-center px-8 pt-4 pb-2 text-[12px] font-bold z-[90] bg-white/80 backdrop-blur-md">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <Signal size={12} strokeWidth={3} />
          <Wifi size={12} strokeWidth={3} />
          <Battery size={16} strokeWidth={2.5} />
        </div>
      </div>
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {children}
      </div>
      <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-900/20 rounded-full z-[100]"></div>
    </div>
  </div>
);

// ==========================================
// 4. MAIN APPLICATION (src/App.jsx)
// ==========================================

export default function App() {
  const [role, setRole] = useState('employee'); 
  const [activeTab, setActiveTab] = useState('home');
  const [isModalOpen, setIsModalOpen] = useState(null); 
  const [selectedItem, setSelectedItem] = useState(null);
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);

  // --- Mock Database State ---
  const [projects, setProjects] = useState([
    { id: 'p1', name: 'Daily Operations', budget: 100000, allocated: 30000, spent: 12400, status: 'active' },
    { id: 'p2', name: 'Mumbai Client Visit', budget: 50000, allocated: 25000, spent: 5000, status: 'active' },
  ]);

  const [allocations, setAllocations] = useState([
    { id: 'a1', userId: 'u1', projectId: 'p1', amount: 5000, purpose: 'Operational Advance', status: 'paid', dateRequested: '20/12/2023', datePaid: '21/12/2023', paymentMode: 'UPI', referenceId: 'UTR9928221' },
    { id: 'a2', userId: 'u1', projectId: 'p2', amount: 2500, purpose: 'Client Travel', status: 'requested', dateRequested: '23/12/2023' },
    { id: 'a3', userId: 'u1', projectId: 'p1', amount: 1500, purpose: 'Printing Stationery', status: 'accepted', dateRequested: '22/12/2023', dateAccepted: '22/12/2023' },
  ]);

  const [expenses, setExpenses] = useState([
    { id: 'e1', userId: 'u1', projectId: 'p1', amount: 450, notes: 'Office Stationary', vendor: 'Ganesh Shop', status: 'approved', date: '21/12/2023', category: 'Stationery', autoApproved: true },
  ]);

  const currentUser = role === 'admin' ? { name: 'CEO / Admin', id: 'admin', avatar: 'AD' } : EMPLOYEES[0];

  // --- Form States ---
  const [expenseForm, setExpenseForm] = useState({
    projectId: 'p1', amount: '', purpose: '', vendor: '', category: 'Stationery',
    city: 'Mumbai', area: '', dateTime: new Date().toISOString().slice(0, 16),
    paymentMode: 'UPI', billType: 'Non-GST', gstAmount: '', receipt: null
  });

  const [allocationForm, setAllocationForm] = useState({
    projectId: 'p1', userId: 'u1', amount: '', purpose: ''
  });

  const [paymentConfirmation, setPaymentConfirmation] = useState({
    mode: 'UPI', referenceId: ''
  });

  // --- Business Logic ---
  const stats = useMemo(() => {
    if (role === 'admin') {
      return {
        totalBudget: projects.reduce((acc, p) => acc + p.budget, 0),
        totalAllocated: projects.reduce((acc, p) => acc + p.allocated, 0),
        totalSpent: expenses.filter(e => e.status === 'approved').reduce((acc, e) => acc + e.amount, 0),
        pendingApprovals: expenses.filter(e => e.status === 'pending').length,
        readyToPayCount: allocations.filter(a => a.status === 'accepted').length,
      };
    } else {
      const userAllocations = allocations.filter(a => a.userId === currentUser.id && a.status === 'paid');
      const userExpenses = expenses.filter(e => e.userId === currentUser.id);
      const allocated = userAllocations.reduce((acc, a) => acc + a.amount, 0);
      const spent = userExpenses.filter(e => e.status === 'approved').reduce((acc, e) => acc + e.amount, 0);
      const pending = userExpenses.filter(e => e.status === 'pending').reduce((acc, e) => acc + e.amount, 0);
      return { allocated, spent, balance: allocated - spent - pending, pendingCount: userExpenses.filter(e => e.status === 'pending').length };
    }
  }, [role, projects, allocations, expenses, currentUser]);

  const handleSimulateOcr = () => {
    setIsOcrProcessing(true);
    setExpenseForm(prev => ({ ...prev, receipt: 'scanning' }));
    setTimeout(() => {
      setExpenseForm(prev => ({ ...prev, amount: '840', vendor: 'Everfresh Groceries', category: 'Groceries', receipt: 'success' }));
      setIsOcrProcessing(false);
    }, 1500);
  };

  const handleFormSubmit = () => {
    const amount = Number(expenseForm.amount);
    const isDuplicate = expenses.some(e => e.vendor === expenseForm.vendor && e.amount === amount);
    const canAutoApprove = amount < 500 && !isDuplicate;
    const newExpense = {
        id: 'e' + (expenses.length + 1),
        userId: currentUser.id,
        projectId: expenseForm.projectId,
        amount: amount,
        notes: expenseForm.purpose,
        vendor: expenseForm.vendor,
        status: canAutoApprove ? 'approved' : 'pending',
        isSuspicious: isDuplicate,
        autoApproved: canAutoApprove,
        date: new Date(expenseForm.dateTime).toLocaleDateString('en-IN'),
        category: expenseForm.category
    };
    setExpenses([newExpense, ...expenses]);
    setIsModalOpen(null);
  };

  return (
    <IPhoneFrame>
      {/* Header Component */}
      <header className="px-6 pt-4 pb-4 sticky top-0 bg-white/90 backdrop-blur-xl z-40 border-b border-slate-100">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg"><ShieldCheck size={20} /></div>
            <div>
              <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest leading-none">Smart</p>
              <span className="font-black text-sm uppercase tracking-tighter text-slate-900 leading-none">Expensify</span>
            </div>
          </div>
          <button className="relative w-9 h-9 flex items-center justify-center text-slate-400 bg-slate-50 rounded-full">
            <Bell size={18} />
            {(role === 'employee' && allocations.some(a => a.status === 'requested')) && <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>}
          </button>
        </div>
        <div className="flex items-center justify-between">
           <h2 className="text-xl font-black text-slate-900 tracking-tight capitalize">{activeTab}</h2>
           <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 uppercase">
             {role === 'admin' ? <ShieldCheck size={10} className="text-indigo-600" /> : <Users size={10} className="text-emerald-600" />}
             {role} Mode
           </div>
        </div>
      </header>

      {/* View Switcher */}
      <main className="flex-1 overflow-y-auto p-6 pb-32">
        {activeTab === 'home' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* 1. Dashboard Visual Card */}
            <div className={`rounded-[40px] p-6 text-white shadow-2xl relative overflow-hidden ${role === 'admin' ? 'bg-slate-900' : 'bg-indigo-600'}`}>
               <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
               <div className="relative z-10">
                  <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mb-1">{role === 'admin' ? 'Global Spending' : 'My Project Wallet'}</p>
                  <h3 className="text-3xl font-black mb-6 tracking-tighter">{formatCurrency(role === 'admin' ? stats.totalSpent : stats.balance)}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/10 rounded-2xl p-3 border border-white/10 backdrop-blur-md">
                      <p className="text-[8px] text-white/50 uppercase font-black tracking-widest mb-1">Limit</p>
                      <p className="font-black text-xs">{formatCurrency(role === 'admin' ? stats.totalAllocated : stats.allocated)}</p>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-3 border border-white/10 backdrop-blur-md">
                      <p className="text-[8px] text-white/50 uppercase font-black tracking-widest mb-1">Alerts</p>
                      <p className="font-black text-xs">{role === 'admin' ? stats.pendingApprovals : stats.pendingCount}</p>
                    </div>
                  </div>
               </div>
            </div>

            {/* 2. Quick Activity Section */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Recent Activity</h4>
              <div className="space-y-3">
                {expenses.slice(0, 5).map(e => (
                  <div key={e.id} className="bg-white p-4 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-3">
                    <div className="w-11 h-11 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                      {e.autoApproved ? <Zap size={20} className="text-amber-500 fill-amber-500" /> : <Receipt size={20} />}
                    </div>
                    <div className="flex-1 overflow-hidden pr-2">
                      <p className="font-black text-sm text-slate-800 truncate leading-tight">{e.notes}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge status={e.status} isSuspicious={e.isSuspicious} autoApproved={e.autoApproved} />
                        <span className="text-[9px] text-slate-300 font-bold">{e.date}</span>
                      </div>
                    </div>
                    <p className="font-black text-sm text-slate-900 shrink-0">{formatCurrency(e.amount)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. Funds/Wallet Tab */}
        {(activeTab === 'funds' || activeTab === 'wallet') && (
          <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
             {role === 'admin' ? (
                <div className="space-y-3">
                   <h5 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest px-2">Ready to Pay ({stats.readyToPayCount})</h5>
                   {allocations.filter(a => a.status === 'accepted').map(a => (
                     <div key={a.id} className="bg-white p-5 rounded-[32px] border border-emerald-100 shadow-sm space-y-3">
                        <div className="flex justify-between items-center">
                           <h4 className="font-black text-lg text-slate-800">{formatCurrency(a.amount)}</h4>
                           <Badge status="accepted" />
                        </div>
                        <p className="text-[11px] text-slate-500 italic">"Advance for {a.purpose}"</p>
                        <button onClick={() => {setSelectedItem(a); setIsModalOpen('allocate-payment')}} className="w-full py-3 bg-emerald-600 text-white font-black rounded-xl text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-50">Transfer Now</button>
                     </div>
                   ))}
                </div>
             ) : (
                <div className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm">
                   <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-center mb-6">Ledger View</h4>
                   <div className="space-y-6">
                      {allocations.filter(a => a.status === 'paid' && a.userId === currentUser.id).map(a => (
                        <div key={a.id} className="flex justify-between items-start pb-4 border-b border-slate-50">
                           <div className="flex gap-3">
                              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><ArrowDownLeft size={16}/></div>
                              <div><p className="text-xs font-black text-slate-800">Received Advance</p><p className="text-[10px] text-slate-400">{a.purpose}</p></div>
                           </div>
                           <p className="text-sm font-black text-emerald-600">+{formatCurrency(a.amount)}</p>
                        </div>
                      ))}
                      {expenses.filter(e => e.userId === currentUser.id).map(e => (
                        <div key={e.id} className="flex justify-between items-start pb-4 border-b border-slate-50">
                           <div className="flex gap-3">
                              <div className="p-2 bg-rose-50 text-rose-600 rounded-lg"><ArrowUpRight size={16}/></div>
                              <div><p className="text-xs font-black text-slate-800">{e.notes}</p><p className="text-[10px] text-slate-400">{e.vendor}</p></div>
                           </div>
                           <p className="text-sm font-black text-rose-600">-{formatCurrency(e.amount)}</p>
                        </div>
                      ))}
                   </div>
                </div>
             )}
          </div>
        )}

        {/* 4. Settings Tab */}
        {activeTab === 'settings' && (
           <div className="space-y-6 animate-in fade-in">
              <div className="bg-white p-8 rounded-[40px] text-center border border-slate-100">
                 <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-black text-slate-400">{currentUser.avatar}</div>
                 <h3 className="font-black text-slate-900 uppercase tracking-tight">{currentUser.name}</h3>
              </div>
              <div className="bg-slate-900 rounded-3xl p-4 space-y-2 text-center">
                <p className="text-[10px] text-white/50 uppercase font-black mb-2 tracking-widest underline decoration-white/20 underline-offset-4">Developer Mode Switcher</p>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => {setRole('admin'); setActiveTab('home')}} className={`py-4 rounded-xl text-[10px] font-black uppercase ${role === 'admin' ? 'bg-white text-slate-900' : 'text-white/40'}`}>CEO View</button>
                  <button onClick={() => {setRole('employee'); setActiveTab('home')}} className={`py-4 rounded-xl text-[10px] font-black uppercase ${role === 'employee' ? 'bg-white text-slate-900' : 'text-white/40'}`}>Staff View</button>
                </div>
              </div>
           </div>
        )}
      </main>

      {/* FAB Component */}
      {activeTab === 'home' && (
        <div className="absolute bottom-28 right-6 z-50">
          <button 
            onClick={() => setIsModalOpen(role === 'admin' ? 'allocate' : 'expense')}
            className={`w-16 h-16 text-white rounded-full shadow-2xl flex items-center justify-center active:scale-90 transition-transform ${role === 'admin' ? 'bg-slate-900' : 'bg-indigo-600'}`}
          >
            <Plus size={32} strokeWidth={3} />
          </button>
        </div>
      )}

      {/* Tab Bar Component */}
      <nav className="h-20 bg-white/95 backdrop-blur-2xl border-t border-slate-100 flex items-center justify-around px-4 pb-4 sticky bottom-0 z-40">
        <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<LayoutDashboard size={22}/>} label="Home" />
        <NavButton active={activeTab === 'funds' || activeTab === 'wallet'} onClick={() => setActiveTab(role === 'admin' ? 'funds' : 'wallet')} icon={role === 'admin' ? <Send size={22}/> : <Wallet size={22}/>} label={role === 'admin' ? "Funds" : "Wallet"} />
        <NavButton active={activeTab === 'history'} onClick={() => setActiveTab('history')} icon={<History size={22}/>} label="History" />
        <NavButton active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} icon={<Settings size={22}/>} label="Account" />
      </nav>

      {/* ==========================================
          5. MODALS (src/components/modals/...)
          ========================================== */}
      
      {/* A. Smart Add Expense Modal (with OCR) */}
      {isModalOpen === 'expense' && (
        <div className="absolute inset-0 z-[100] flex flex-col justify-end">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={() => setIsModalOpen(null)} />
          <div className="relative bg-white rounded-t-[50px] p-8 max-h-[92vh] overflow-y-auto animate-in slide-in-from-bottom-full duration-300 shadow-2xl">
             <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8"></div>
             <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2"><Receipt size={24} className="text-indigo-600" /> New Claim</h3>
             
             <div className="space-y-6 pb-12">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Scan Official Receipt</label>
                    {expenseForm.receipt === 'scanning' ? (
                        <div className="w-full border-2 border-indigo-100 rounded-[35px] p-10 flex flex-col items-center justify-center bg-indigo-50/50">
                            <Loader2 className="text-indigo-600 animate-spin mb-2" size={24} />
                            <p className="text-[10px] font-black text-indigo-500 uppercase">Analyzing Bill...</p>
                        </div>
                    ) : expenseForm.receipt === 'success' ? (
                        <div className="relative rounded-[35px] overflow-hidden border-4 border-emerald-50 aspect-video bg-slate-100 shadow-lg">
                            <img src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-70" alt="Receipt" />
                            <div className="absolute inset-0 bg-emerald-900/20 flex items-center justify-center p-4">
                               <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 shadow-xl">
                                  <CheckCircle2 size={16} className="text-emerald-500" /><span className="text-[10px] font-black uppercase text-emerald-600">OCR Verify Success</span>
                               </div>
                            </div>
                        </div>
                    ) : (
                        <button onClick={handleSimulateOcr} className="w-full border-2 border-dashed border-indigo-100 rounded-[35px] p-10 flex flex-col items-center justify-center bg-indigo-50/20 hover:bg-indigo-50 transition-all">
                            <Camera size={28} className="text-indigo-600 mb-2" /><p className="text-xs font-black text-indigo-500 uppercase tracking-widest text-center px-10 leading-tight">Scan Receipt (Auto-Fill Amount & Vendor)</p>
                        </button>
                    )}
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Purpose & Description</label>
                    <input value={expenseForm.purpose} onChange={e => setExpenseForm({...expenseForm, purpose: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold outline-none" placeholder="Reason for spending?" />
                </div>

                <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Vendor / Shop Name</label>
                    <div className="relative">
                        <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                        <input value={expenseForm.vendor} onChange={e => setExpenseForm({...expenseForm, vendor: e.target.value})} className="w-full pl-12 p-4 bg-slate-50 rounded-2xl text-sm font-bold outline-none" placeholder="Enter shop name" />
                        {expenseForm.receipt === 'success' && <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-black text-emerald-500 uppercase bg-emerald-50 px-2 py-1 rounded">By OCR</span>}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Amount (₹)</label>
                        <input value={expenseForm.amount} onChange={e => setExpenseForm({...expenseForm, amount: e.target.value})} type="number" className="w-full p-4 bg-slate-50 rounded-2xl text-lg font-black outline-none border-2 border-indigo-50" placeholder="0.00" />
                        {Number(expenseForm.amount) > 0 && Number(expenseForm.amount) < 500 && (
                           <p className="text-[9px] text-emerald-500 font-black uppercase tracking-tighter mt-1 flex items-center gap-1"><Zap size={10} className="fill-emerald-500"/> Auto-Approve Enabled</p>
                        )}
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Category</label>
                        <select className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold outline-none"><option>Groceries</option><option>Printing</option><option>Travel</option><option>Other</option></select>
                    </div>
                </div>

                <button onClick={handleFormSubmit} disabled={isOcrProcessing || !expenseForm.amount || !expenseForm.receipt} className="w-full py-6 bg-indigo-600 text-white font-black rounded-[28px] shadow-2xl">Submit Official Claim</button>
             </div>
          </div>
        </div>
      )}

      {/* B. Admin Allocate Request Modal */}
      {isModalOpen === 'allocate' && (
        <div className="absolute inset-0 z-[100] flex flex-col justify-end">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={() => setIsModalOpen(null)} />
          <div className="relative bg-white rounded-t-[50px] p-8 animate-in slide-in-from-bottom-full duration-300">
             <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8"></div>
             <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-2"><Send className="text-indigo-600" /> Fund Request</h3>
             <div className="space-y-6 pb-8">
                <div className="space-y-1">
                   <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest px-1">Employee & Project</label>
                   <div className="grid grid-cols-2 gap-2">
                      <select className="p-4 bg-slate-50 rounded-2xl text-[10px] font-black outline-none border border-slate-100">{EMPLOYEES.map(u => <option key={u.id}>{u.name}</option>)}</select>
                      <select className="p-4 bg-slate-50 rounded-2xl text-[10px] font-black outline-none border border-slate-100">{projects.map(p => <option key={p.id}>{p.name}</option>)}</select>
                   </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Advance Amount (₹)</label>
                    <input type="number" value={allocationForm.amount} onChange={e => setAllocationForm({...allocationForm, amount: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl text-xl font-black outline-none border-2 border-indigo-50" placeholder="0.00" />
                </div>
                <div className="space-y-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Purpose of Advance</label>
                    <input type="text" value={allocationForm.purpose} onChange={e => setAllocationForm({...allocationForm, purpose: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold outline-none" placeholder="Reason for request?" />
                </div>
                <button onClick={() => setIsModalOpen(null)} className="w-full py-5 bg-slate-900 text-white font-black rounded-[24px] shadow-2xl">Send Controlled Request</button>
             </div>
          </div>
        </div>
      )}

      {/* C. Admin Payment Processing Modal */}
      {isModalOpen === 'allocate-payment' && selectedItem && (
        <div className="absolute inset-0 z-[100] flex flex-col justify-end">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in" onClick={() => setIsModalOpen(null)} />
          <div className="relative bg-white rounded-t-[50px] p-8 animate-in slide-in-from-bottom-full duration-300 shadow-2xl">
             <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8"></div>
             <h3 className="text-xl font-black text-emerald-600 mb-6 flex items-center gap-2 uppercase tracking-tighter"><Banknote /> Process Transfer</h3>
             
             <div className="space-y-6">
                <div className="bg-emerald-50 p-6 rounded-[35px] border border-emerald-100 flex flex-col items-center text-center shadow-inner">
                   <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">Paying {EMPLOYEES.find(u => u.id === selectedItem.userId)?.name}</p>
                   <h2 className="text-3xl font-black text-emerald-900 tracking-tighter">{formatCurrency(selectedItem.amount)}</h2>
                </div>
                <div className="space-y-4">
                   <div className="flex gap-2">
                        {['UPI', 'Cash', 'Bank'].map(mode => (
                           <button key={mode} onClick={() => setPaymentConfirmation({...paymentConfirmation, mode})} className={`flex-1 py-3.5 rounded-2xl text-[10px] font-black uppercase transition-all ${paymentConfirmation.mode === mode ? 'bg-emerald-600 text-white shadow-xl' : 'bg-slate-50 text-slate-400'}`}>{mode}</button>
                        ))}
                   </div>
                   <input type="text" value={paymentConfirmation.referenceId} onChange={e => setPaymentConfirmation({...paymentConfirmation, referenceId: e.target.value})} className="w-full p-4 bg-slate-50 rounded-2xl text-sm font-bold outline-none border border-slate-100" placeholder="UTR / Reference ID (Recommended)" />
                </div>
                <button onClick={() => setIsModalOpen(null)} className="w-full py-5 bg-emerald-600 text-white font-black rounded-[28px] shadow-2xl shadow-emerald-50 uppercase tracking-widest text-xs">Confirm Payment Sent</button>
             </div>
          </div>
        </div>
      )}
    </IPhoneFrame>
  );
}