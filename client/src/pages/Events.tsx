import React from 'react';
import { Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';

const events = [
  {
    date: "August 25th, 2027",
    title: "Fall Orientation Week & Campus Welcome Bonfire",
    time: "6:00 PM - 10:00 PM",
    location: "The Nexus Quad",
    tag: "Social",
    color: "bg-blue-100 text-blue-700"
  },
  {
    date: "October 15th, 2027",
    title: "The Global 'AuraHack' Hackathon",
    time: "Friday 8:00 AM - Sunday 8:00 AM (48 Hours)",
    location: "Quantum Library Level 3",
    tag: "Competition",
    color: "bg-purple-100 text-purple-700"
  },
  {
    date: "February 10th, 2028",
    title: "Annual Silicon Valley Recruiter Career Fair",
    time: "10:00 AM - 4:00 PM",
    location: "Main Exhibition Hall",
    tag: "Career",
    color: "bg-emerald-100 text-emerald-700"
  },
  {
    date: "May 20th, 2028",
    title: "Tech Symposium & Final Year Project Demos",
    time: "9:00 AM - 5:00 PM",
    location: "AuraTech Innovation Center",
    tag: "Academic",
    color: "bg-orange-100 text-orange-700"
  }
];

const Events: React.FC = () => {
  return (
    <div className="min-h-screen bg-background pt-24 px-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full border border-primary/20 shadow-sm mb-6">
            <CalendarIcon className="w-4 h-4" /> Event Calendar
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-manrope text-white mb-4">Upcoming on Campus</h1>
          <p className="text-on-surface-variant font-lexend text-lg max-w-2xl">
            Stay plugged into the community. From 48-hour coding marathons to exclusive recruiter networking, here's what is happening at AuraTech.
          </p>
        </div>

        <div className="space-y-8">
          {events.map((event, idx) => (
            <div key={idx} className="group bg-surface-lowest p-6 md:p-10 rounded-[2.5rem] shadow-xl border border-white/5 hover:border-primary/30 transition-all flex flex-col md:flex-row gap-6 md:gap-12 relative overflow-hidden backdrop-blur-md">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="shrink-0 md:w-56 pt-1 relative z-10">
                <p className="text-primary font-black font-manrope text-2xl mb-1">{event.date.split(',')[0]}</p>
                <p className="text-on-surface-variant font-lexend text-base opacity-80">{event.date.split(',')[1]?.trim()}</p>
              </div>
              
              <div className="flex-1 relative z-10">
                <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-bold font-manrope text-white group-hover:text-primary transition-colors">{event.title}</h3>
                  <span className={`px-4 py-1.5 rounded-xl text-xs font-bold shrink-0 border border-white/10 ${event.color.replace('bg-', 'bg-opacity-20 bg-')}`}>
                    {event.tag}
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-on-surface-variant font-lexend text-sm mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    {event.time}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    {event.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
