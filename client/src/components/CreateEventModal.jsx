import { useState, useEffect } from 'react';
import { X, Loader2, Calendar, MapPin, Tag, Info, Phone, Mail, Image as ImageIcon, Upload } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const CreateEventModal = ({ isOpen, onClose, onSuccess, editEvent }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [posterFile, setPosterFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    category: 'Hackathon',
    description: '',
    date: '',
    venue: '',
    registrationFee: 0,
    deadline: '',
    contactPerson: { name: '', email: '', phone: '' },
    college: { name: user.college?.name || '', location: user.college?.location || '' }
  });

  useEffect(() => {
    if (editEvent) {
      setFormData({
        ...editEvent,
        date: editEvent.date.split('T')[0],
        deadline: editEvent.deadline.split('T')[0]
      });
      if (editEvent.poster) setPreviewUrl(editEvent.poster);
    }
  }, [editEvent]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPosterFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const form = new FormData();
      if (posterFile) {
        form.append('poster', posterFile);
      }
      form.append('data', JSON.stringify(formData));

      const config = {
        headers: { 'Content-Type': 'multipart/form-data' }
      };

      if (editEvent) {
        await axios.put(`http://localhost:5000/api/events/${editEvent._id}`, form, config);
        toast.success('Event updated successfully');
      } else {
        await axios.post('http://localhost:5000/api/events', form, config);
        toast.success('Event created successfully');
      }
      onSuccess();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save event');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl"
      >
        <div className="flex items-center justify-between p-8 border-b dark:border-slate-800">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {editEvent ? 'Update Event' : 'Create New Event'}
            </h2>
            <p className="text-sm text-slate-500">Fill in the details to publish your event</p>
          </div>
          <button onClick={onClose} className="p-3 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-10 space-y-10 custom-scrollbar">
          {/* Basic Info */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
               <div className="w-2 h-8 bg-primary-600 rounded-full"></div>
               <h3 className="font-black text-lg uppercase tracking-wider text-slate-400">Basic Information</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Event Title</label>
                <div className="relative">
                  <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    required
                    type="text"
                    className="input-field pl-12"
                    placeholder="e.g. National Level Hackathon 2024"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Category</label>
                <select 
                  className="input-field appearance-none"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {['Hackathon', 'Symposium', 'Workshop', 'Technical Event', 'Cultural Event', 'Internship Drive', 'Placement Drive'].map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Description</label>
              <div className="relative">
                <Info className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                <textarea
                  required
                  rows="4"
                  className="input-field pl-12 pt-3"
                  placeholder="Tell students what this event is all about..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>
          </section>

          {/* Date & Venue */}
          <section className="space-y-6">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-8 bg-primary-600 rounded-full"></div>
                <h3 className="font-black text-lg uppercase tracking-wider text-slate-400">Date & Venue</h3>
             </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Event Date</label>
                <input
                  required
                  type="date"
                  className="input-field"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Venue</label>
                <input
                  required
                  type="text"
                  className="input-field"
                  placeholder="e.g. Auditorium A"
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Reg. Fee (₹)</label>
                <input
                  type="number"
                  className="input-field"
                  value={formData.registrationFee}
                  onChange={(e) => setFormData({ ...formData, registrationFee: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Registration Deadline</label>
              <input
                required
                type="date"
                className="input-field"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              />
            </div>
          </section>

          {/* Poster Upload */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-8 bg-primary-600 rounded-full"></div>
                <h3 className="font-black text-lg uppercase tracking-wider text-slate-400">Event Poster</h3>
             </div>
            <div className="flex flex-col md:flex-row gap-8 items-start">
               <div className="w-full md:w-64 h-40 relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 flex items-center justify-center group cursor-pointer hover:border-primary-500 transition-colors">
                  {previewUrl ? (
                    <img src={previewUrl} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <div className="text-center p-4">
                       <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                       <span className="text-xs font-bold text-slate-400 uppercase">Click to Upload</span>
                    </div>
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
               </div>
               <div className="flex-grow space-y-2">
                  <p className="font-bold text-slate-700 dark:text-slate-300">Upload high-quality poster</p>
                  <p className="text-sm text-slate-500">Recommended size: 1200x800px. Max 5MB. Support: JPG, PNG, WEBP.</p>
                  {posterFile && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                       <Upload className="w-3 h-3" />
                       {posterFile.name}
                    </div>
                  )}
               </div>
            </div>
          </section>

          {/* Contact Details (Editable) */}
          <section className="space-y-6">
             <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-8 bg-primary-600 rounded-full"></div>
                <h3 className="font-black text-lg uppercase tracking-wider text-slate-400">Organizer Contact</h3>
             </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Contact Name</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  placeholder="John Doe"
                  value={formData.contactPerson.name}
                  onChange={(e) => setFormData({ ...formData, contactPerson: { ...formData.contactPerson, name: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Email</label>
                <input
                  type="email"
                  required
                  className="input-field"
                  placeholder="john@college.edu"
                  value={formData.contactPerson.email}
                  onChange={(e) => setFormData({ ...formData, contactPerson: { ...formData.contactPerson, email: e.target.value } })}
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-3 text-slate-700 dark:text-slate-300">Phone</label>
                <input
                  type="tel"
                  required
                  className="input-field"
                  placeholder="+91..."
                  value={formData.contactPerson.phone}
                  onChange={(e) => setFormData({ ...formData, contactPerson: { ...formData.contactPerson, phone: e.target.value } })}
                />
              </div>
            </div>
          </section>

          <div className="flex gap-4 pt-10">
            <button type="button" onClick={onClose} className="flex-1 px-8 py-4 border-2 border-slate-200 dark:border-slate-800 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] btn-primary h-auto py-4 text-lg"
            >
              {loading ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : (editEvent ? 'Update Event' : 'Publish Event')}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default CreateEventModal;
