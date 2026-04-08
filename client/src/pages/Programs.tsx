import React from 'react';
import { BookOpen, Monitor, Briefcase, ChevronRight } from 'lucide-react';

const programs = [
  {
    title: "B.S. in Applied Artificial Intelligence",
    icon: <Monitor className="w-8 h-8 text-blue-600" />,
    duration: "4 Years (120 Credits)",
    focus: "Machine Learning, Neural Networks, Agentic Frameworks, and Robotics. Hands-on training with large language models.",
    color: "bg-blue-50 border-blue-100"
  },
  {
    title: "B.S. in Quantum Computing & Data Science",
    icon: <BookOpen className="w-8 h-8 text-purple-600" />,
    duration: "4 Years (120 Credits)",
    focus: "Quantum cryptography, big data analytics, and cloud infrastructure scale engineering.",
    color: "bg-purple-50 border-purple-100"
  },
  {
    title: "MBA in Tech Management",
    icon: <Briefcase className="w-8 h-8 text-emerald-600" />,
    duration: "2 Years (60 Credits)",
    focus: "Bridging the gap between software engineering and corporate leadership. Startup incubations and corporate strategy.",
    color: "bg-emerald-50 border-emerald-100"
  }
];

const Programs: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f7f9fb] pt-24 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full shadow-sm mb-4">
            World-Class Curriculum
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-manrope text-[#191c1e] mb-4">Academic Programs</h1>
          <p className="text-gray-600 font-lexend text-lg max-w-2xl">
            AuraTech offers 3 elite flagship programs designed alongside industry partners to build the technology leaders of tomorrow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, idx) => (
            <div key={idx} className={`p-8 rounded-3xl border shadow-sm hover:shadow-lg transition-all flex flex-col h-full bg-white group hover:-translate-y-1`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors ${prog.color}`}>
                {prog.icon}
              </div>
              <h3 className="text-2xl font-bold font-manrope mb-3 text-[#191c1e]">{prog.title}</h3>
              <div className="flex items-center gap-2 text-sm font-bold text-gray-500 mb-4 bg-gray-100 w-fit px-3 py-1 rounded-lg">
                {prog.duration}
              </div>
              <p className="text-gray-600 font-lexend mb-8 flex-1 leading-relaxed">
                {prog.focus}
              </p>
              
              <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mt-auto border-t border-gray-100 pt-6">
                Apply Now <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;
