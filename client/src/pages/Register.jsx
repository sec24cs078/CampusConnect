import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Loader2, ShieldCheck, GraduationCap, School } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { GoogleLogin } from '@react-oauth/google';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    college: { name: '', location: '' }
  });
  const [isLoading, setIsLoading] = useState(false);
  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await register(formData);
      toast.success('Registration successful!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-20 flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 transition-colors">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full"
      >
        <div className="glass p-8 md:p-12 rounded-3xl shadow-2xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Create Account</h1>
            <p className="text-slate-500 dark:text-slate-400">Join our growing campus community</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-8">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'student' })}
                className={`flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${formData.role === 'student' ? 'bg-white dark:bg-slate-700 shadow-md text-primary-600 font-bold' : 'text-slate-500'}`}
              >
                <GraduationCap className="w-5 h-5" />
                <span>Student</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'admin' })}
                className={`flex items-center justify-center gap-2 py-3 rounded-lg transition-all ${formData.role === 'admin' ? 'bg-white dark:bg-slate-700 shadow-md text-primary-600 font-bold' : 'text-slate-500'}`}
              >
                <School className="w-5 h-5" />
                <span>College Admin</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field pl-11"
                    placeholder="Alex Johnson"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field pl-11"
                    placeholder="alex@uni.edu"
                    required
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="input-field pl-11"
                  placeholder="Min. 8 characters"
                  required
                />
              </div>
            </div>

            {formData.role === 'admin' && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-6 pt-4 border-t dark:border-slate-800"
              >
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">College Name</label>
                  <input
                    type="text"
                    value={formData.college.name}
                    onChange={(e) => setFormData({ ...formData, college: { ...formData.college, name: e.target.value } })}
                    className="input-field"
                    placeholder="Oxford Institute of Technology"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-slate-700 dark:text-slate-300">Location</label>
                  <input
                    type="text"
                    value={formData.college.location}
                    onChange={(e) => setFormData({ ...formData, college: { ...formData.college, location: e.target.value } })}
                    className="input-field"
                    placeholder="Silicon Valley"
                  />
                </div>
              </motion.div>
            )}

            <div className="pt-4 flex flex-col items-center gap-6">
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary w-full flex items-center justify-center space-x-2 h-12"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    <ShieldCheck className="w-5 h-5" />
                    <span>Create Account</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-4 w-full">
                <div className="h-px bg-slate-200 dark:bg-slate-800 flex-grow"></div>
                <span className="text-xs text-slate-400 uppercase font-bold">Or</span>
                <div className="h-px bg-slate-200 dark:bg-slate-800 flex-grow"></div>
              </div>

              <GoogleLogin
                onSuccess={async (credentialResponse) => {
                  try {
                    await googleLogin(credentialResponse.credential);
                    toast.success('Google registration successful!');
                    navigate('/');
                  } catch (err) {
                    toast.error('Google registration failed');
                  }
                }}
                onError={() => {
                  toast.error('Registration Failed');
                }}
              />
            </div>
          </form>

          <p className="mt-8 text-center text-slate-600 dark:text-slate-400">
            Already have an account? <Link to="/login" className="text-primary-600 font-bold hover:underline">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
