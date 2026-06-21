import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Clock, ShieldCheck, Mail, Phone, Users, Share2, Heart, ExternalLink, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/events/${id}`);
        setEvent(res.data);
      } catch (err) {
        toast.error('Event not found');
        navigate('/events');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    if (!user) {
      toast.error('Please login to register');
      navigate('/login');
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only students can register for events');
      return;
    }

    setIsRegistering(true);
    try {
      await axios.post('http://localhost:5000/api/registrations', { 
        eventId: id,
        details: { department: 'CS', yearOfStudy: '3rd' } // Simulated
      });
      toast.success('Successfully registered! Confirmation email sent.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsRegistering(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="w-10 h-10 text-primary-600 animate-spin" /></div>;
  if (!event) return null;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen pb-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Image and Description */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              <img src={event.poster} alt={event.name} className="w-full h-[400px] object-cover" />
              <div className="absolute top-6 left-6 flex gap-3">
                <span className="px-4 py-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-full text-sm font-bold text-primary-600">
                  {event.category}
                </span>
                <span className="px-4 py-1.5 bg-green-500/90 backdrop-blur-md rounded-full text-sm font-bold text-white">
                  Registration Open
                </span>
              </div>
            </motion.div>

            <div className="glass p-8 rounded-3xl space-y-6">
              <div className="flex justify-between items-start">
                <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{event.name}</h1>
                <div className="flex gap-2">
                  <button className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="p-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-rose-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary-600" />
                  <span className="font-medium">{event.college?.name}, {event.venue}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary-600" />
                  <span className="font-medium">Open to all Depts</span>
                </div>
              </div>

              <div className="prose dark:prose-invert max-w-none">
                <h3 className="text-xl font-bold mb-4">About the Event</h3>
                <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                  {event.description}
                  <br /><br />
                  Join us for an exciting day of innovation, networking, and learning. Whether you're a seasoned pro or just starting out, there's something for everyone. Don't miss this opportunity to showcase your skills and win exciting prizes!
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t dark:border-slate-800">
                <div>
                  <h4 className="font-bold mb-4 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-primary-600" />
                    Event Guidelines
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li>• Bring your valid college ID card</li>
                    <li>• Reach the venue 30 mins before start</li>
                    <li>• Certificates will be provided to all</li>
                    <li>• Registration fee is non-refundable</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-primary-600" />
                    Contact Organizer
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                        <Mail className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="text-sm">
                        <p className="font-bold">{event.contactPerson?.name || 'Administrator'}</p>
                        <p className="text-slate-500">{event.contactPerson?.email || 'events@college.edu'}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sidebar Registration */}
          <div className="space-y-6">
            <div className="glass p-8 rounded-3xl sticky top-28 border-2 border-primary-100 dark:border-primary-900/30">
              <div className="mb-6">
                <span className="text-slate-500 block mb-1">Registration Fee</span>
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                  {event.registrationFee === 0 ? 'FREE' : `₹${event.registrationFee}`}
                </span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary-600" />
                    <span className="text-sm font-bold">Event Date</span>
                  </div>
                  <span className="text-sm">{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-rose-600 font-bold">
                  <div className="flex items-center gap-3 text-slate-900 dark:text-white">
                    <Clock className="w-5 h-5 text-rose-500" />
                    <span className="text-sm">Deadline</span>
                  </div>
                  <span className="text-sm">{new Date(event.deadline).toLocaleDateString()}</span>
                </div>
              </div>

              <button
                onClick={handleRegister}
                disabled={isRegistering}
                className="w-full btn-primary h-14 flex items-center justify-center gap-2 text-lg shadow-2xl shadow-primary-500/40"
              >
                {isRegistering ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>
                    <span>Register Now</span>
                    <ExternalLink className="w-5 h-5" />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-500 mt-6 leading-relaxed">
                By clicking Register, you agree to our <br /> terms and conditions for this event.
              </p>
            </div>

            <div className="glass p-6 rounded-3xl bg-secondary-600 text-slate-900 dark:text-white border-none">
              <h4 className="font-bold mb-2">Venue Location</h4>
              <p className="text-sm text-slate-500 mb-4">{event.venue}</p>
              <div className="h-40 bg-slate-200 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                 <MapPin className="w-8 h-8 text-slate-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
