import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, HeartHandshake, MapPin, Calendar } from 'lucide-react';
import { INTERNSHIPS_DATA, LEADERSHIP_ACTIVITIES } from '../data/portfolioData';

export const InternshipsAndActivities: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left: Internships & Industrial Workshops */}
          <div className="lg:col-span-7">
            <span className="text-xs font-mono uppercase tracking-widest text-[#367BFF] font-semibold">
              05 • Practical Exposure
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101B35] mb-8">
              Internships & Training
            </h2>

            <div className="space-y-6">
              {INTERNSHIPS_DATA.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm hover:border-[#367BFF]/40 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#367BFF] bg-[#367BFF]/10 px-2.5 py-1 rounded-md">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#101B35] flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#8B5CF6]" />
                    {item.role} — {item.organization}
                  </h3>

                  <ul className="mt-3 space-y-1.5 text-sm text-slate-600 list-disc list-inside">
                    {item.highlights.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Academic & Leadership Activities */}
          <div className="lg:col-span-5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-semibold">
              06 • Campus & Community
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#101B35] mb-8">
              Leadership & Academic Activities
            </h2>

            <div className="space-y-6">
              {LEADERSHIP_ACTIVITIES.map((act) => (
                <div
                  key={act.role}
                  className="rounded-2xl bg-gradient-to-br from-[#101B35] to-[#18284D] text-white p-6 sm:p-7 shadow-lg"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/30 flex items-center justify-center mb-4">
                    <HeartHandshake className="w-6 h-6 text-[#22D3EE]" />
                  </div>
                  <span className="text-xs font-mono text-[#22D3EE]">{act.period}</span>
                  <h3 className="font-display font-bold text-xl mt-1">{act.role}</h3>
                  <p className="text-sm text-slate-300 mt-0.5">{act.organization}</p>

                  <ul className="mt-4 space-y-2.5 text-sm text-slate-200 border-t border-white/10 pt-4">
                    {act.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] mt-2 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};