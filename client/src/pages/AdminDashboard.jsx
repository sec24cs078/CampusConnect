import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit, Trash2, Users, Download, Eye, Loader2, Calendar, Target, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import CreateEventModal from '../components/CreateEventModal';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const fetchMyEvents = async () => {
    try {
      // For simplicity, we filter all events createdBy the user
      const res = await axios.get('http://localhost:5000/api/events');
      setEvents(res.data.filter(e => e.createdBy === user._id));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyEvents();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await axios.delete(`http://localhost:5000/api/events/${id}`);
        toast.success('Event deleted successfully');
        fetchMyEvents();
      } catch (err) {
        toast.error('Failed to delete event');
      }
    }
  };

  const handleEdit = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="w-10 h-10 text-primary-600 animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-12 pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
               <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-bold rounded-full uppercase tracking-wider">
                 Admin Panel
               </span>
               <span className="text-slate-400 text-sm">• {user.college?.name}</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Manage Events</h1>
          </div>
          <button 
            onClick={() => { setSelectedEvent(null); setIsModalOpen(true); }}
            className="btn-primary flex items-center gap-2 h-12 shadow-2xl shadow-primary-500/30"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Event</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="glass p-8 rounded-3xl">
             <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
                   <Calendar className="w-6 h-6" />
                </div>
                <span className="text-green-500 text-sm font-bold flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" /> +12%
                </span>
             </div>
             <h4 className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Total Events</h4>
             <p className="text-4xl font-black">{events.length}</p>
          </div>
          <div className="glass p-8 rounded-3xl">
             <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center text-purple-600">
                   <Users className="w-6 h-6" />
                </div>
                <span className="text-green-500 text-sm font-bold flex items-center">
                  <TrendingUp className="w-4 h-4 mr-1" /> +150
                </span>
             </div>
             <h4 className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Total Registrations</h4>
             <p className="text-4xl font-black">1.2k</p>
          </div>
          <div className="glass p-8 rounded-3xl">
             <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-2xl flex items-center justify-center text-orange-600">
                   <Target className="w-6 h-6" />
                </div>
                <span className="text-slate-400 text-sm font-bold uppercase">Estimated Reach</span>
             </div>
             <h4 className="text-slate-500 text-sm font-bold mb-1 uppercase tracking-wider">Impressions</h4>
             <p className="text-4xl font-black">25k</p>
          </div>
        </div>

        {/* Events Table/List */}
        <div className="glass rounded-3xl overflow-hidden shadow-xl border-none">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-100 dark:bg-slate-800/50">
                <tr>
                  <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Event Details</th>
                  <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Category</th>
                  <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Participants</th>
                  <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-8 py-5 text-sm font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-slate-800">
                {events.length > 0 ? events.map((event) => (
                  <tr key={event._id} className="hover:bg-slate-50 dark:hover:bg-primary-950/10 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <img src={event.poster} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white line-clamp-1">{event.name}</p>
                          <p className="text-xs text-slate-500">{new Date(event.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-semibold">
                        {event.category}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-primary-500" />
                        <span className="font-bold text-sm">45</span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-green-500 uppercase">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                        Active
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleEdit(event)}
                          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDelete(event._id)}
                          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="px-8 py-20 text-center text-slate-400 font-medium">
                      No events created yet. Start by clicking "Create New Event".
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Participant List Section (Footer of dashboard) */}
        <div className="mt-12 flex justify-between items-center glass p-6 rounded-3xl">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm">Export All Participant Data</p>
                <p className="text-xs text-slate-500">Download CSV/Excel file for all active events</p>
              </div>
           </div>
           <button className="px-6 py-2 border-2 border-slate-200 dark:border-slate-800 rounded-xl font-bold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
             Generate Report
           </button>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <CreateEventModal 
            isOpen={isModalOpen} 
            onClose={() => setIsModalOpen(false)} 
            onSuccess={() => { setIsModalOpen(false); fetchMyEvents(); }}
            editEvent={selectedEvent}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
