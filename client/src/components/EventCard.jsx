import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ExternalLink, Clock } from 'lucide-react';

const EventCard = ({ event }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="card group cursor-pointer h-full flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.poster}
          alt={event.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary-600 shadow-lg">
          {event.category}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-xs text-primary-600 dark:text-primary-400 font-bold uppercase tracking-wider mb-2">
          <Clock className="w-3.5 h-3.5" />
          <span>Reg. Deadline: {formatDate(event.deadline)}</span>
        </div>
        
        <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white line-clamp-1 group-hover:text-primary-600 transition-colors">
          {event.name}
        </h3>
        
        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 line-clamp-2 flex-grow">
          {event.description}
        </p>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
            <Calendar className="w-4 h-4 text-primary-500" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
            <MapPin className="w-4 h-4 text-primary-500" />
            <span className="line-clamp-1">{event.venue}, {event.college?.name}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t dark:border-slate-800">
          <span className="font-bold text-lg text-slate-900 dark:text-white">
            {event.registrationFee === 0 ? 'Free' : `₹${event.registrationFee}`}
          </span>
          <Link
            to={`/events/${event._id}`}
            className="flex items-center gap-2 text-primary-600 font-bold hover:gap-3 transition-all"
          >
            <span>Details</span>
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
