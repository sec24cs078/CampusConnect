import { useState, useEffect } from 'react';
import axios from 'axios';
import { Shield, TrendingUp, Users, Calendar, AlertCircle, Trash2, CheckCircle, BarChart3, Database, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

const SuperAdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  const fetchData = async () => {
    try {
      const statsRes = await axios.get('http://localhost:5000/api/admin/stats');
      setStats(statsRes.data);
      const usersRes = await axios.get('http://localhost:5000/api/admin/users');
      setUsers(usersRes.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center font-bold">Initializing SuperAdmin Control...</div>;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center gap-6 mb-12 bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800">
           <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-red-500/20">
              <Shield className="w-8 h-8" />
           </div>
           <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Super Admin Hub</h1>
              <p className="text-slate-500 font-medium">Platform-wide oversight and analytics engine</p>
           </div>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Total Users', value: stats?.totalUsers, icon: Users, color: 'text-blue-500' },
              { label: 'Live Events', value: stats?.totalEvents, icon: Calendar, color: 'text-purple-500' },
              { label: 'Total Regs', value: stats?.totalRegistrations, icon: TrendingUp, color: 'text-green-500' },
              { label: 'Spam Alerts', value: '0', icon: AlertCircle, color: 'text-amber-500' },
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-3xl"
              >
                 <stat.icon className={`w-8 h-8 ${stat.color} mb-4`} />
                 <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                 <p className="text-4xl font-black mt-2">{stat.value}</p>
              </motion.div>
            ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
           {/* Sidebar Controls */}
           <div className="lg:w-1 whitespace-nowrap lg:min-w-[250px] space-y-4">
              {[
                { id: 'overview', label: 'Platform Overview', icon: BarChart3 },
                { id: 'users', label: 'User Management', icon: Users },
                { id: 'database', label: 'System Logs', icon: Database },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${activeTab === item.id ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl' : 'text-slate-500 hover:bg-white dark:hover:bg-slate-900'}`}
                >
                   <item.icon className="w-5 h-5" />
                   <span className="font-bold">{item.label}</span>
                </button>
              ))}
           </div>

           {/* Main View Area */}
           <div className="flex-grow">
              {activeTab === 'overview' && (
                <div className="space-y-12">
                   <div className="glass p-10 rounded-[2.5rem]">
                      <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                         <TrendingUp className="text-primary-600" />
                         Growth Analytics
                      </h3>
                      <div className="h-64 flex items-end justify-between gap-4">
                         {[60, 45, 75, 90, 65, 85, 100].map((h, i) => (
                           <div key={i} className="flex-grow bg-slate-100 dark:bg-slate-800 rounded-lg relative overflow-hidden group">
                              <motion.div 
                                initial={{ height: 0 }}
                                animate={{ height: `${h}%` }}
                                className="absolute bottom-0 w-full bg-primary-600 group-hover:bg-primary-500 transition-colors"
                              ></motion.div>
                           </div>
                         ))}
                      </div>
                      <div className="flex justify-between mt-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
                         <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="glass p-10 rounded-[2.5rem]">
                         <h3 className="font-black mb-6">Recent Events</h3>
                         <div className="space-y-6">
                            {(stats?.recentEvents || []).map(event => (
                              <div key={event._id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl">
                                 <div className="flex items-center gap-4">
                                    <img src={event.poster} className="w-10 h-10 rounded-lg object-cover" />
                                    <div>
                                       <p className="text-sm font-bold">{event.name}</p>
                                       <p className="text-xs text-slate-500">{event.college?.name}</p>
                                    </div>
                                 </div>
                                 <CheckCircle className="w-5 h-5 text-green-500" />
                              </div>
                            ))}
                         </div>
                      </div>
                      <div className="glass p-10 rounded-[2.5rem]">
                         <h3 className="font-black mb-6">Category Distribution</h3>
                         <div className="space-y-4">
                            {(stats?.categoryStats || []).map(cat => (
                              <div key={cat._id} className="space-y-2">
                                 <div className="flex justify-between text-sm font-bold">
                                    <span>{cat._id}</span>
                                    <span>{cat.count}</span>
                                 </div>
                                 <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary-600" style={{ width: `${(cat.count/stats.totalEvents)*100}%` }}></div>
                                 </div>
                              </div>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'users' && (
                <div className="glass rounded-[2.5rem] overflow-hidden">
                   <div className="p-8 border-b dark:border-slate-800 flex justify-between items-center">
                      <h3 className="font-black text-xl">User Directory</h3>
                      <div className="relative w-64">
                         <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                         <input className="input-field pl-10 text-sm h-10" placeholder="Search by name or email..." />
                      </div>
                   </div>
                   <div className="overflow-x-auto">
                      <table className="w-full">
                         <thead className="bg-slate-50 dark:bg-slate-800/50">
                            <tr>
                               <th className="px-8 py-5 text-left text-xs font-black uppercase text-slate-400 tracking-wider">User</th>
                               <th className="px-8 py-5 text-left text-xs font-black uppercase text-slate-400 tracking-wider">Role</th>
                               <th className="px-8 py-5 text-left text-xs font-black uppercase text-slate-400 tracking-wider">Joined</th>
                               <th className="px-8 py-5 text-right text-xs font-black uppercase text-slate-400 tracking-wider">Actions</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y dark:divide-slate-800">
                            {users.map(u => (
                              <tr key={u._id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                                 <td className="px-8 py-6">
                                    <div className="flex items-center gap-3">
                                       <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center font-bold">
                                          {u.name.charAt(0)}
                                       </div>
                                       <div>
                                          <p className="font-bold">{u.name}</p>
                                          <p className="text-xs text-slate-500">{u.email}</p>
                                       </div>
                                    </div>
                                 </td>
                                 <td className="px-8 py-6">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${u.role === 'superadmin' ? 'bg-red-100 text-red-600' : u.role === 'admin' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                       {u.role}
                                    </span>
                                 </td>
                                 <td className="px-8 py-6 text-sm text-slate-500">
                                    {new Date(u.createdAt).toLocaleDateString()}
                                 </td>
                                 <td className="px-8 py-6 text-right">
                                    <button className="p-2 text-slate-400 hover:text-red-500 transition-colors">
                                       <Trash2 className="w-5 h-5" />
                                    </button>
                                 </td>
                              </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
