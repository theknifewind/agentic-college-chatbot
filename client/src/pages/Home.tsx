import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { GraduationCap, Calendar, Award, MessageCircle, LogOut } from 'lucide-react';
import { HeroGeometric } from '../components/ui/shape-landing-hero';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#030303] text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 lg:px-12 bg-black/50 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-indigo-400" />
            <span className="font-manrope font-bold text-2xl tracking-tighter text-white">AuraTech</span>
          </Link>
          <span className="text-gray-400 font-semibold text-sm hidden sm:block">University Platform</span>
        </div>
        <div className="flex items-center gap-4 text-sm font-lexend font-medium">
          {user ? (
            <>
              <span className="hidden md:inline">Welcome, {user.name}</span>
              <button onClick={logout} className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-indigo-300 hover:text-indigo-200 transition-colors">Sign In</Link>
              <Link to="/signup" className="px-5 py-2 bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 rounded-xl hover:bg-indigo-600/40 transition-colors shadow-lg">Get Started</Link>
            </>
          )}
        </div>
      </nav>

      {/* Animated Hero Section */}
      <HeroGeometric badge="AuraTech University" title1="Elevate Your" title2="Academic Journey" />

      {/* Dashing Mentors Section */}
      <section className="px-6 lg:px-12 py-24 relative overflow-hidden">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold mb-4 font-manrope bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">World-Class Faculty</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-lexend text-lg">Learn from visionary pioneers blending advanced research with scalable, real-world tech logic.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { name: 'Dr. Sarah Jenkins', title: 'Applied Artificial Intelligence', focus: 'Scalable LLM frameworks & Transformer Math', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
            { name: 'Dr. David Mitchell', title: 'Quantum Computing', focus: 'Post-Quantum Cryptography & Hardware', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
            { name: 'Dr. Emily Carter', title: 'Tech Management', focus: 'Startup Incubation & Valley Capital', img: 'https://randomuser.me/api/portraits/women/68.jpg' },
            { name: 'Dr. Robert Hayes', title: 'Data Science', focus: 'High-Dimensional Analytics & Deep Learning', img: 'https://randomuser.me/api/portraits/men/46.jpg' },
            { name: 'Dr. Victoria Sterling', title: 'Autonomous Robotics', focus: 'Computer Vision & Real-Time Navigation', img: 'https://randomuser.me/api/portraits/women/24.jpg' },
            { name: 'Dr. James Harrison', title: 'Cybersecurity', focus: 'Red Teaming & Zero-Trust Architecture', img: 'https://randomuser.me/api/portraits/men/75.jpg' }
          ].map((mentor, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white/5 backdrop-blur-lg p-6 rounded-3xl border border-white/10 hover:border-indigo-500/50 transition-colors overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 flex items-center gap-4 mb-4">
                <div className="h-16 w-16 rounded-full p-1 bg-gradient-to-br from-indigo-400 to-rose-400">
                  <img src={mentor.img} alt={mentor.name} className="w-full h-full object-cover rounded-full border border-black" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-white font-manrope">{mentor.name}</h3>
                  <p className="text-indigo-300 text-xs font-semibold tracking-wide uppercase">{mentor.title}</p>
                </div>
              </div>
              <p className="relative z-10 text-gray-400 text-sm leading-relaxed border-t border-white/10 pt-4 mt-2">
                {mentor.focus}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animated Gated Content Area */}
      <section className="px-6 lg:px-12 py-24 relative overflow-hidden bg-gradient-to-t from-black to-[#030303]">
        <div className="mb-16 text-center z-10 relative">
          <h2 className="text-4xl font-bold mb-4 font-manrope text-white">Student Life & Resources</h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-lexend">Access the AI counselor, placement statistics, and event calendars.</p>
        </div>

        {user ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 max-w-6xl mx-auto">
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white/5 p-8 rounded-3xl backdrop-blur-md border border-white/10 hover:border-indigo-500/50 transition-colors">
              <MessageCircle className="h-10 w-10 text-indigo-400 mb-6" />
              <h3 className="text-xl font-bold mb-3 font-manrope text-white">EduReach AI Chat</h3>
              <p className="text-gray-400 mb-6 text-sm">Ask anything about courses, fees, or deadlines. AuraTech's intelligent assistant.</p>
              <button onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))} className="text-indigo-400 font-semibold text-sm hover:underline inline-flex items-center">Start Chatting &rarr;</button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} className="bg-white/5 p-8 rounded-3xl backdrop-blur-md border border-white/10 hover:border-rose-500/50 transition-colors">
              <Award className="h-10 w-10 text-rose-400 mb-6" />
              <h3 className="text-xl font-bold mb-3 font-manrope text-white">Placement Records</h3>
              <p className="text-gray-400 mb-6 text-sm">View historical hiring data and connect with our fast-growing alumni network.</p>
              <button onClick={() => navigate('/stats')} className="text-rose-400 font-semibold text-sm hover:underline inline-flex items-center">View Stats &rarr;</button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} className="bg-white/5 p-8 rounded-3xl backdrop-blur-md border border-white/10 hover:border-amber-500/50 transition-colors">
              <Calendar className="h-10 w-10 text-amber-500 mb-6" />
              <h3 className="text-xl font-bold mb-3 font-manrope text-white">Event Calendar</h3>
              <p className="text-gray-400 mb-6 text-sm">Tech symposiums, cultural fests, and expert guest lectures all in one place.</p>
              <button onClick={() => navigate('/events')} className="text-amber-500 font-semibold text-sm hover:underline inline-flex items-center">See Schedule &rarr;</button>
            </motion.div>
          </div>
        ) : (
          <motion.div 
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-gradient-to-br from-indigo-900/40 to-rose-900/20 p-16 rounded-[2.5rem] text-center border border-white/10 relative overflow-hidden shadow-2xl z-10 mx-auto max-w-4xl backdrop-blur-xl"
          >
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
            <div className="relative z-10">
              <h3 className="text-3xl lg:text-4xl font-bold mb-6 font-manrope text-white">Unlock The Campus</h3>
              <p className="text-gray-300 mb-10 text-lg max-w-xl mx-auto font-lexend">
                Gain access to our 24/7 EduReach Assistant, live student analytics, and elite academic timelines.
              </p>
              <Link to="/signup" className="inline-block bg-white text-black px-10 py-5 rounded-2xl font-bold uppercase tracking-wider text-sm shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform">
                Sign Up & Enter
              </Link>
            </div>
          </motion.div>
        )}
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-white/10 relative z-20 bg-black">
        <div className="flex justify-center items-center gap-2 mb-4">
          <GraduationCap className="h-6 w-6 text-indigo-400" />
          <span className="font-manrope font-bold text-xl text-white">AuraTech</span>
        </div>
        <p className="text-gray-500 font-lexend text-sm">© 2026 AuraTech University Platform. Professional AI-First Campus.</p>
      </footer>
    </div>
  );
};

export default Home;
