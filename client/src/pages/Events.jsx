import { useState, useEffect } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';
import { Search, Filter, SlidersHorizontal, LayoutGrid, List, Calendar, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [view, setView] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  // Advanced state
  const [college, setCollege] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const categories = [
    'All', 'Hackathon', 'Symposium', 'Workshop', 'Technical Event', 'Cultural Event', 'Internship Drive', 'Placement Drive',
  ];

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (category && category !== 'All') params.category = category;
      if (college) params.college = college;
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;
      
      const res = await axios.get('http://localhost:5000/api/events', { params });
      setEvents(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEvents();
    }, 500);
    return () => clearTimeout(timer);
  }, [search, category, college, startDate, endDate]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setCollege('');
    setStartDate('');
    setEndDate('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-8 pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Explore Events</h1>
            <p className="text-slate-500 dark:text-slate-400">Find the best opportunities from colleges across the country</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`p-1 rounded-lg bg-white dark:bg-slate-900 border dark:border-slate-800 flex shadow-sm`}>
              <button 
                onClick={() => setView('grid')}
                className={`p-2 rounded-md ${view === 'grid' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600' : 'text-slate-400'}`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setView('list')}
                className={`p-2 rounded-md ${view === 'list' ? 'bg-primary-100 dark:bg-primary-900/40 text-primary-600' : 'text-slate-400'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2.5 rounded-lg border flex items-center gap-2 transition-all ${showFilters ? 'bg-primary-600 border-primary-600 text-white' : 'bg-white dark:bg-slate-900 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary-500'}`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="font-bold text-sm">Filters</span>
            </button>
          </div>
        </div>

        {/* Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-8"
            >
              <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-xl dark:border dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Search Title</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      className="input-field pl-10 h-10 text-sm" 
                      placeholder="Event name..." 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">College Name</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="text" 
                      className="input-field pl-10 h-10 text-sm" 
                      placeholder="e.g. Oxford" 
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="date" 
                      className="input-field pl-10 h-10 text-sm" 
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex items-end gap-3">
                  <div className="flex-grow">
                     <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-3">End Date</label>
                     <input 
                        type="date" 
                        className="input-field h-10 text-sm" 
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                  </div>
                  <button 
                    onClick={clearFilters}
                    className="p-2.5 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    title="Clear Filters"
                  >
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Filter */}
        <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-6 py-2.5 rounded-full whitespace-nowrap font-semibold border-2 transition-all ${
                category === cat || (cat === 'All' && !category)
                  ? 'bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/30 ring-4 ring-primary-500/10'
                  : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-primary-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="h-[400px] bg-white dark:bg-slate-900 rounded-2xl animate-pulse">
                  <div className="h-48 bg-slate-100 dark:bg-slate-800 rounded-t-2xl mb-4"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-slate-100 dark:bg-slate-800 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-1/2"></div>
                    <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded w-full"></div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : events.length > 0 ? (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={view === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
                : "flex flex-col gap-6"
              }
            >
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <SlidersHorizontal className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No events found</h3>
              <p className="text-slate-500">Try adjusting your search or filter keywords</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Events;
