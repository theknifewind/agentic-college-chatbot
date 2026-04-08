import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { GraduationCap, Users, Calendar, Award, MessageCircle, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';

const campusImages = [
  "https://media.istockphoto.com/id/1779070756/photo/two-university-students-walk-down-campus-stairs.jpg?s=612x612&w=0&k=20&c=N7d2_6_aoPReJd9b6fUMG9xWwEj-yX9UG-qjdcIxws0=",
  "https://www.southernliving.com/thmb/7jkAMLd-bOkSr3gRiU2Gnk8giLs=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Campusscene-4483b6a70dc748908a80e602723e78fd.jpg",
  "https://media.istockphoto.com/id/1347616560/photo/a-view-of-the-fa%C3%A7ades-of-royce-hall-and-haines-hall-at-university-of-california-los-angeles.jpg?s=612x612&w=0&k=20&c=4vosGBb4ozEBntNcp0cQvk5rNuM_8wYbredw06rchlc="
];

const Home: React.FC = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [currentImg, setCurrentImg] = useState(0);

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev + 1) % campusImages.length);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev - 1 + campusImages.length) % campusImages.length);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 lg:px-12 bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-[#eceef0]">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="font-manrope font-bold text-2xl tracking-tighter text-primary">EduReach</span>
          </Link>

          <select className="bg-white border border-[#eceef0] text-gray-700 py-2 px-4 rounded-xl text-sm font-semibold shadow-sm hover:border-gray-300 focus:outline-none focus:border-primary/50 cursor-pointer hidden sm:block transition-colors">
            <option value="auratech">AuraTech University</option>
          </select>
        </div>
        <div className="flex items-center gap-4 text-sm font-lexend font-medium">
          {user ? (
            <>
              <span className="hidden md:inline">Welcome, {user.name}</span>
              <button onClick={logout} className="flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-primary hover:bg-surface-low rounded-lg transition-colors border border-transparent hover:border-outline-variant/30">Sign In</Link>
              <Link to="/signup" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-container transition-colors shadow-md">Get Started</Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 lg:px-12 py-20 lg:py-32 grid lg:grid-cols-2 gap-12 items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary opacity-5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary opacity-5 rounded-full blur-3xl -z-10"></div>

        <div className="space-y-6">
          <div className="inline-block px-3 py-1 bg-[#f2f4f6] text-primary text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
            The Agentic College Experience
          </div>
          <h1 className="text-display-lg text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
            Next-gen learning begins here.
          </h1>
          <p className="text-gray-600 text-lg lg:text-xl max-w-xl leading-relaxed">
            Navigate your academic future with our intelligent AI concierge. Instant answers, beautiful curriculum design, and 24/7 support.
          </p>
          <div className="pt-4 flex gap-4">
            {!user && (
              <Link to="/signup" className="bg-gradient-to-br from-primary to-primary-container text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity whitespace-nowrap">
                Join the Campus
              </Link>
            )}
            <button onClick={() => navigate('/programs')} className="bg-white text-[#191c1e] border border-[#c2c6d4]/30 px-8 py-4 rounded-xl font-semibold hover:bg-[#f2f4f6] transition-colors shadow-sm whitespace-nowrap">
              View Programs
            </button>
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] lg:h-[500px] bg-gray-100 flex items-center justify-center group border border-[#c2c6d4]/20">
          <img src={campusImages[currentImg]} alt="Students on campus" className="w-full h-full object-cover transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent opacity-80 pointer-events-none"></div>

          <button onClick={prevImg} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button onClick={nextImg} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 p-2 rounded-full text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100">
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="absolute top-4 right-4 flex gap-2">
            {campusImages.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all ${i === currentImg ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}></div>
            ))}
          </div>

          <div className="absolute bottom-8 left-8 right-8 text-white pointer-events-none transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <h3 className="font-manrope text-2xl font-bold mb-2">Campus Life</h3>
            <p className="font-lexend text-sm opacity-90">Experience the vibrant community of scholars and innovators.</p>
          </div>
        </div>
      </section>

      {/* Mentors Section (Visible to all) */}
      <section className="px-6 lg:px-12 py-24 bg-[#f2f4f6]/60 border-y border-[#eceef0]">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4 font-manrope">World-Class Mentors</h2>
          <p className="text-gray-600 max-w-2xl font-lexend">Learn from industry leaders blending academic rigor with real-world application.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Dr. Sarah Jenkins', title: 'Artificial Intelligence', focus: 'Scalable LLM frameworks.', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
            { name: 'Dr. David Mitchell', title: 'Quantum Computing', focus: 'Cryptography & hardware scaling.', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
            { name: 'Dr. Emily Carter', title: 'Tech Management', focus: 'Silicon Valley startup incubation.', img: 'https://randomuser.me/api/portraits/women/68.jpg' },
            { name: 'Dr. Robert Hayes', title: 'Data Science', focus: 'High-dimensional predictive modeling.', img: 'https://randomuser.me/api/portraits/men/46.jpg' },
            { name: 'Dr. Victoria Sterling', title: 'Artificial Intelligence', focus: 'Autonomous Robotics.', img: 'https://randomuser.me/api/portraits/women/24.jpg' },
            { name: 'Dr. James Harrison', title: 'Tech Management', focus: 'Corporate venture capital.', img: 'https://randomuser.me/api/portraits/men/75.jpg' }
          ].map((mentor, i) => (
            <div key={i} className="bg-white p-6 rounded-[1.5rem] shadow-[0px_4px_24px_rgba(25,28,30,0.03)] border border-[#c2c6d4]/15 hover:shadow-[0px_12px_32px_rgba(25,28,30,0.06)] transition-shadow">
              <div className="h-56 rounded-xl bg-gray-200 mb-6 overflow-hidden">
                <img src={mentor.img} alt={mentor.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-bold text-xl mb-1 font-manrope">{mentor.name}</h3>
              <p className="text-primary text-sm font-semibold mb-3 tracking-wide">{mentor.title}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{mentor.focus}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gated Content Area */}
      <section className="px-6 lg:px-12 py-24 relative overflow-hidden">
        <div className="mb-16 text-center z-10 relative">
          <h2 className="text-4xl font-bold mb-4 font-manrope">Student Life & Resources</h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-lexend">Access the AI counselor, placement statistics, and event calendars.</p>
        </div>

        {user ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#c2c6d4]/20 hover:shadow-lg transition-shadow">
              <MessageCircle className="h-10 w-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3 font-manrope">AI Chat Assistant</h3>
              <p className="text-gray-600 mb-6 text-sm">Ask anything about courses, fees, or deadlines. Instant Agentic RAG answers.</p>
              <button onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))} className="text-primary font-semibold text-sm hover:underline inline-flex items-center">Start Chatting &rarr;</button>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#c2c6d4]/20 hover:shadow-lg transition-shadow">
              <Award className="h-10 w-10 text-secondary mb-6" />
              <h3 className="text-xl font-bold mb-3 font-manrope">Placement Records</h3>
              <p className="text-gray-600 mb-6 text-sm">View historical hiring data and connect with our fast-growing alumni network.</p>
              <button onClick={() => navigate('/stats')} className="text-secondary font-semibold text-sm hover:underline inline-flex items-center">View Stats &rarr;</button>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#c2c6d4]/20 hover:shadow-lg transition-shadow">
              <Calendar className="h-10 w-10 text-[#942500] mb-6" />
              <h3 className="text-xl font-bold mb-3 font-manrope">Event Calendar</h3>
              <p className="text-gray-600 mb-6 text-sm">Tech symposiums, cultural fests, and expert guest lectures all in one place.</p>
              <button onClick={() => navigate('/events')} className="text-[#942500] font-semibold text-sm hover:underline inline-flex items-center">See Schedule &rarr;</button>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-primary to-primary-container p-16 rounded-[2.5rem] text-center text-white relative overflow-hidden shadow-2xl z-10 mx-auto max-w-4xl">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>
            <div className="relative z-10">
              <h3 className="text-3xl lg:text-4xl font-bold mb-6 font-manrope">Want to See More?</h3>
              <p className="text-white/80 mb-10 text-lg max-w-xl mx-auto font-lexend">
                Unlock exclusive student features including our 24/7 AI chat agent, placement stats, and campus event timelines.
              </p>
              <Link to="/signup" className="inline-block bg-white text-primary px-10 py-5 rounded-2xl font-bold uppercase tracking-wider text-sm shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-105 transition-transform">
                Sign Up to Unlock
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-[#f2f4f6] py-12 px-6 lg:px-12 text-center border-t border-[#eceef0]">
        <div className="flex items-center justify-center gap-2 mb-4">
          <GraduationCap className="h-6 w-6 text-gray-400" />
          <span className="font-manrope font-bold text-xl text-gray-400">EduReach</span>
        </div>
        <p className="text-gray-500 font-lexend text-sm">© 2026 EduReach Platform. Built for the future of education.</p>
      </footer>
    </div>
  );
};

export default Home;
