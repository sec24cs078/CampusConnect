import { Globe, MessageSquare, Share2, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t dark:border-slate-800 pt-16 pb-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <Calendar className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                CampusConnect
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              The unified platform for college events, workshops, and symposiums. Helping students discover and grow.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:bg-primary-600 hover:text-white transition-all">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:bg-primary-600 hover:text-white transition-all">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-600 dark:text-slate-300 hover:bg-primary-600 hover:text-white transition-all">
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Home</Link></li>
              <li><Link to="/events" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">All Events</Link></li>
              <li><Link to="/login" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Student Login</Link></li>
              <li><Link to="/register" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Admin Registration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6">Categories</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Hackathons</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Symposiums</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Internship Drives</a></li>
              <li><a href="#" className="text-slate-500 dark:text-slate-400 hover:text-primary-600 transition-colors">Workshops</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-slate-500 dark:text-slate-400">
                <MapPin className="w-5 h-5 text-primary-600 shrink-0" />
                <span>123 University Road, Innovation Hub, Tech City - 600001</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500 dark:text-slate-400">
                <Phone className="w-5 h-5 text-primary-600 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500 dark:text-slate-400">
                <Mail className="w-5 h-5 text-primary-600 shrink-0" />
                <span>support@campusconnect.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t dark:border-slate-800 text-center text-slate-500 dark:text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} CampusConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
