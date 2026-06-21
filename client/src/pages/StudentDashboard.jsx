import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Calendar, Bookmark, History, Settings, ExternalLink, MapPin, Clock, MoreVertical, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('registered');
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMyRegistrations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/registrations/my');
        setRegistrations(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMyRegistrations();
  }, []);

  const menuItems = [
    { id: 'registered', label: 'My Registrations', icon: Calendar },
    { id: 'saved', label: 'Saved Events', icon: Bookmark },
    { id: 'history', label: 'Past Events', icon: History },
    { id: 'settings', label: 'Profile Settings', icon: Settings },
  ];

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="w-10 h-10 text-primary-600 animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass p-8 rounded-3xl text-center">
              <div className="w-24 h-24 bg-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-primary-500/20">
                {user.name.charAt(0)}
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
              <p className="text-sm text-slate-500 mb-6">{user.email}</p>
              <div className="pt-6 border-t dark:border-slate-800">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Total Registrations</span>
                <p className="text-4xl font-black text-primary-600 mt-2">{registrations.length}</p>
              </div>
            </div>

            <div className="glass p-4 rounded-3xl">
              <nav className="space-y-1">
                {menuItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${activeTab === item.id ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-bold">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {menuItems.find(m => m.id === activeTab).label}
                </h1>
                <p className="text-slate-500 dark:text-slate-400">Manage your event participation and performance</p>
              </div>
              <button className="hidden sm:flex items-center gap-2 text-primary-600 font-bold hover:underline">
                Refresh Data
              </button>
            </div>

            {activeTab === 'registered' && (
              <div className="grid grid-cols-1 gap-6">
                {registrations.length > 0 ? (
                  registrations.map((reg) => (
                    <motion.div
                      key={reg._id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="glass p-6 rounded-3xl flex flex-col md:flex-row gap-6 items-center shadow-sm hover:shadow-md transition-shadow"
                    >
                      <img 
                        src={reg.event?.poster} 
                        alt="" 
                        className="w-full md:w-32 h-24 object-cover rounded-2xl"
                      />
                      <div className="flex-grow space-y-2">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase text-primary-600">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Status: {reg.status}</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{reg.event?.name}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-4 h-4" />
                            <span>{reg.event?.venue}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(reg.event?.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-primary-600 hover:text-white transition-all">
                          <ExternalLink className="w-5 h-5" />
                        </button>
                        <button className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-20 text-center glass rounded-3xl">
                    <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-400">No active registrations</h3>
                    <p className="text-slate-400 mt-2">Discover exciting events and start your journey</p>
                  </div>
                )}
              </div>
            )}

            {activeTab !== 'registered' && (
              <div className="py-32 text-center glass rounded-3xl">
                <Settings className="w-16 h-16 text-slate-300 mx-auto mb-4 animate-spin-slow" />
                <h3 className="text-xl font-bold text-slate-400">Section Under Development</h3>
                <p className="text-slate-400 mt-2">We are working hard to bring this feature to you soon!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
