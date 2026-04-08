import React from 'react';
import { TrendingUp, DollarSign, Target, Briefcase } from 'lucide-react';

const Stats: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f2f4f6] pt-24 px-6 pb-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-manrope text-[#191c1e] mb-4">Placement & Career Outcomes</h1>
          <p className="text-gray-600 font-lexend text-lg max-w-2xl mx-auto">
            Our dedicated Career Nexus Center ensures our students transition seamlessly into the workforce. See our latest cohort statistics below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-[#191c1e] mb-2">95%</h3>
            <p className="text-gray-500 font-lexend text-sm">Placement Rate within 3 months of graduation</p>
          </div>
          
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-[#191c1e] mb-2">$145k</h3>
            <p className="text-gray-500 font-lexend text-sm">Average B.S. starting salary</p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-[#191c1e] mb-2">$185k</h3>
            <p className="text-gray-500 font-lexend text-sm">Average MBA starting salary (+ Equity)</p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-4xl font-bold font-manrope text-[#191c1e] mb-2">100%</h3>
            <p className="text-gray-500 font-lexend text-sm">Students complete a Silicon Valley Internship</p>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 lg:p-16 border border-gray-100 shadow-[0px_4px_24px_rgba(25,28,30,0.03)] flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-3xl font-bold font-manrope mb-6">Top Recruiting Partners</h2>
            <p className="text-gray-600 leading-relaxed font-lexend mb-8">
              AuraTech graduates are highly sought after by the world's most innovative technology companies. Our alumni network spans across major big-tech firms, aggressively funded stealth AI startups, and quantitative finance powerhouses.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Google', 'Meta', 'OpenAI', 'Tesla', 'SpaceX', 'Anthropic', 'Neuralink', 'Stripe'].map((company, i) => (
                <span key={i} className="px-5 py-2.5 bg-gray-50 border border-gray-200 text-gray-700 font-bold rounded-lg text-sm transition-colors hover:bg-gray-100 cursor-default">
                  {company}
                </span>
              ))}
            </div>
          </div>
          
          <div className="w-full lg:w-[400px] bg-gradient-to-br from-primary to-primary-container p-8 rounded-3xl text-white shadow-xl">
            <h3 className="font-bold text-xl mb-4 font-manrope flex items-center gap-2"><Target className="w-5 h-5"/> Career Support</h3>
            <ul className="space-y-4 font-lexend text-sm text-white/90">
              <li className="flex gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full mt-2 shrink-0"></div> 1-on-1 personalized resume writing</li>
              <li className="flex gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full mt-2 shrink-0"></div> Mock technical interviews with specialized FAANG engineers</li>
              <li className="flex gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full mt-2 shrink-0"></div> Bi-annual private recruitment fairs</li>
              <li className="flex gap-3"><div className="w-1.5 h-1.5 bg-white rounded-full mt-2 shrink-0"></div> Exclusive access to seed funding venture capitalist networks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
