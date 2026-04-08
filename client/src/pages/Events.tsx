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
    <div className="min-h-screen bg-[#f7f9fb] pt-24 px-6 pb-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full shadow-sm mb-4">
            <CalendarIcon className="w-3 h-3" /> Event Calendar
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-manrope text-[#191c1e] mb-4">Upcoming on Campus</h1>
          <p className="text-gray-600 font-lexend text-lg">
            Stay plugged into the community. From 48-hour coding marathons to exclusive recruiter networking, here's what is happening at AuraTech.
          </p>
        </div>

        <div className="space-y-6">
          {events.map((event, idx) => (
            <div key={idx} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-shadow flex flex-col md:flex-row gap-6 md:gap-10">
              <div className="shrink-0 md:w-48 pt-1">
                <p className="text-primary font-bold font-manrope text-xl">{event.date.split(',')[0]}</p>
                <p className="text-gray-400 font-lexend text-sm">{event.date.split(',')[1]?.trim()}</p>
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-2xl font-bold font-manrope text-[#191c1e]">{event.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${event.color}`}>
                    {event.tag}
                  </span>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-gray-500 font-lexend text-sm mt-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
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
