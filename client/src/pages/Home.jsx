import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, MapPin, Calendar, Users, Trophy } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/events');
        setFeaturedEvents(res.data.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const stats = [
    { label: 'Active Events', value: '150+', icon: Calendar },
    { label: 'Connected Colleges', value: '45+', icon: MapPin },
    { label: 'Student Users', value: '12k+', icon: Users },
    { label: 'Cash Prizes', value: '50L+', icon: Trophy },
  ];

  const categories = [
    { name: 'Hackathon', count: 12, color: 'bg-blue-500' },
    { name: 'Symposium', count: 8, color: 'bg-purple-500' },
    { name: 'Workshop', count: 15, color: 'bg-green-500' },
    { name: 'Technical', count: 22, color: 'bg-orange-500' },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-semibold mb-6 inline-block">
              🚀 Launching the Future of Event Management
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight">
              Empowering Campus <br />
              <span className="bg-gradient-to-r from-primary-600 to-indigo-500 bg-clip-text text-transparent">Connections</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              The ultimate portal for discovering and managing college symposiums, hackathons, and workshops. Join thousands of students today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/events" className="btn-primary flex items-center space-x-2 w-full sm:w-auto justify-center">
                <span>Explore Events</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/register" className="px-8 py-3 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 transition-all w-full sm:w-auto">
                Join as College
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-slate-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Featured Events</h2>
              <p className="text-slate-500 dark:text-slate-400">Handpicked events you don't want to miss</p>
            </div>
            <Link to="/events" className="text-primary-600 font-semibold flex items-center gap-2 hover:underline">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="h-[400px] bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse"></div>)
            ) : (
              featuredEvents.map(event => (
                <EventCard key={event._id} event={event} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-16">Browse by Category</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                whileHover={{ y: -5 }}
                className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm cursor-pointer"
              >
                <div className={`w-12 h-12 ${cat.color} rounded-xl mb-6 mx-auto flex items-center justify-center text-white`}>
                  <Star className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{cat.name}</h3>
                <p className="text-slate-500 text-sm">{cat.count} Events Available</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
