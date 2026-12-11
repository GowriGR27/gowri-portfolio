import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Compass, Target, Globe2, Award } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION_DATA } from '../data/portfolioData';

export const AboutAndEducation: React.FC = () => {
  return (
    <>
      {/* ABOUT ME & CAREER OBJECTIVES */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#367BFF] font-semibold">
              01 • Profile & Academic Vision
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#101B35]">
              About Me
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Bio & Career Objective */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-5 text-slate-600 leading-relaxed text-base"
            >
              {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              {/* Career Objective Callout Card */}
              <div className="mt-6 p-6 rounded-2xl bg-gradient-to-br from-[#101B35] to-[#18284D] text-white shadow-lg border border-[#367BFF]/25">
                <div className="flex items-center gap-2.5 text-[#22D3EE] font-display font-bold text-sm uppercase tracking-wider mb-2">
                  <Target className="w-4 h-4" />
                  Career Objective
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  {PERSONAL_INFO.careerObjective}
                </p>
              </div>
            </motion.div>

            {/* Right Column: Areas of Interest & Languages */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-2.5 font-display font-bold text-[#101B35] text-lg mb-4">
                  <Compass className="w-5 h-5 text-[#8B5CF6]" />
                  Areas of Interest
                </div>
                <div className="flex flex-wrap gap-2">
                  {PERSONAL_INFO.areasOfInterest.map((interest) => (
                    <span
                      key={interest}
                      className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-[#101B35] shadow-2xs"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-2.5 font-display font-bold text-[#101B35] text-lg mb-4">
                  <Globe2 className="w-5 h-5 text-[#367BFF]" />
                  Languages
                </div>
                <div className="space-y-3">
                  {PERSONAL_INFO.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between text-sm bg-white p-3 rounded-xl border border-slate-200/70"
                    >
                      <span className="font-semibold text-[#101B35]">{lang.name}</span>
                      <span className="text-xs font-mono text-[#367BFF] bg-[#367BFF]/10 px-2.5 py-1 rounded">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EDUCATION TIMELINE */}
      <section id="education" className="py-20 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-semibold">
              02 • Academic Background
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#101B35]">
              Education Timeline
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l-2 border-[#367BFF]/30 space-y-8 max-w-4xl">
            {EDUCATION_DATA.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-slate-200/80 hover:border-[#367BFF]/50 transition-colors"
              >
                {/* Timeline Node */}
                <span className="absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rounded-full bg-gradient-to-r from-[#367BFF] to-[#8B5CF6] ring-4 ring-slate-50" />

                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#367BFF] bg-[#367BFF]/10 px-3 py-1 rounded-full">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>

                  {edu.score && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      <Award className="w-3.5 h-3.5" />
                      Aggregate: {edu.score}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-[#101B35]">{edu.degree}</h3>
                {edu.specialization && (
                  <p className="text-sm sm:text-base font-semibold text-[#8B5CF6] mt-1">
                    {edu.specialization}
                  </p>
                )}
                <p className="text-sm font-medium text-slate-700 mt-2">
                  {edu.institution} • <span className="text-slate-500">{edu.location}</span>
                </p>
                {edu.details && (
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">{edu.details}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};