import React from 'react';
import { TrendingUp, IndianRupee, Target, Briefcase } from 'lucide-react';

const Stats: React.FC = () => {
  return (
    <div className="min-h-screen bg-background pt-24 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-manrope text-white mb-4">Placement & Career Outcomes</h1>
          <p className="text-on-surface-variant font-lexend text-lg max-w-2xl mx-auto">
            Our dedicated Career Nexus Center ensures our students transition seamlessly into the workforce. See our latest cohort statistics below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-surface-lowest p-8 rounded-[2.5rem] border border-white/5 shadow-xl text-center backdrop-blur-md">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/20">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-white mb-2">95%</h3>
            <p className="text-on-surface-variant font-lexend text-sm">Placement Rate within 3 months of graduation</p>
          </div>
          
          <div className="bg-surface-lowest p-8 rounded-[2.5rem] border border-white/5 shadow-xl text-center backdrop-blur-md">
            <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-500/20">
              <IndianRupee className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-white mb-2">₹18.5 LPA</h3>
            <p className="text-on-surface-variant font-lexend text-sm">Average B.Tech starting salary</p>
          </div>

          <div className="bg-surface-lowest p-8 rounded-[2.5rem] border border-white/5 shadow-xl text-center backdrop-blur-md">
            <div className="w-12 h-12 bg-violet-500/10 text-violet-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-violet-500/20">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-white mb-2">₹26.5 LPA</h3>
            <p className="text-on-surface-variant font-lexend text-sm">Average MBA starting salary (+ Equity)</p>
          </div>

          <div className="bg-surface-lowest p-8 rounded-[2.5rem] border border-white/5 shadow-xl text-center backdrop-blur-md">
            <div className="w-12 h-12 bg-rose-500/10 text-rose-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-500/20">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-white mb-2">100%</h3>
            <p className="text-on-surface-variant font-lexend text-sm">Students complete a Silicon Valley Internship</p>
          </div>
        </div>

        <div className="bg-surface-lowest rounded-[3rem] p-10 lg:p-16 border border-white/5 shadow-2xl flex flex-col lg:flex-row items-center gap-12 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
          <div className="flex-1 relative z-10">
            <h2 className="text-3xl font-bold font-manrope mb-6 text-white">Top Recruiting Partners</h2>
            <p className="text-on-surface-variant leading-relaxed font-lexend mb-8 text-lg">
              AuraTech graduates are highly sought after by the world's most innovative technology companies. Our alumni network spans across major big-tech firms, aggressively funded stealth AI startups, and quantitative finance powerhouses.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Google', 'Meta', 'OpenAI', 'Tesla', 'SpaceX', 'Anthropic', 'Neuralink', 'Stripe'].map((company, i) => (
                <span key={i} className="px-6 py-3 bg-white/5 border border-white/10 text-on-surface font-bold rounded-2xl text-sm transition-all hover:bg-white/10 hover:border-primary/50 cursor-default shadow-sm">
                  {company}
                </span>
              ))}
            </div>
          </div>
          
          <div className="w-full lg:w-[400px] bg-gradient-to-br from-primary to-primary-container p-10 rounded-[2.5rem] text-white shadow-2xl relative z-10 transition-transform hover:scale-[1.02]">
            <h3 className="font-bold text-2xl mb-6 font-manrope flex items-center gap-3"><Target className="w-6 h-6"/> Career Support</h3>
            <ul className="space-y-5 font-lexend text-base text-white/90">
              <li className="flex gap-4 items-start"><div className="w-2 h-2 bg-white rounded-full mt-2 shrink-0 shadow-[0_0_10px_white]"></div> 1-on-1 personalized resume writing</li>
              <li className="flex gap-4 items-start"><div className="w-2 h-2 bg-white rounded-full mt-2 shrink-0 shadow-[0_0_10px_white]"></div> Mock technical interviews with specialized FAANG engineers</li>
              <li className="flex gap-4 items-start"><div className="w-2 h-2 bg-white rounded-full mt-2 shrink-0 shadow-[0_0_10px_white]"></div> Bi-annual private recruitment fairs</li>
              <li className="flex gap-4 items-start"><div className="w-2 h-2 bg-white rounded-full mt-2 shrink-0 shadow-[0_0_10px_white]"></div> Exclusive access to seed funding venture capitalist networks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
