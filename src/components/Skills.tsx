import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, CircuitBoard, Radio, Wrench, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillCategory } from '../types/portfolio';

const ICON_MAP: Record<SkillCategory['iconName'], React.FC<{ className?: string }>> = {
  Code2,
  Cpu,
  CircuitBoard,
  Radio,
  Wrench,
  Layers,
};

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#367BFF] font-semibold">
            03 • Core Competencies
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#101B35]">
            Technical Skills
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Tools, hardware platforms, EDA suites, and engineering methodologies documented across my
            academic coursework, internships, and projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const IconComponent = ICON_MAP[category.iconName];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="group rounded-2xl bg-slate-50/80 border border-slate-200/90 p-6 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 hover:border-[#367BFF]/40 transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, #101B35 0%, ${category.accent} 100%)`,
                    }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#101B35]">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-xl bg-white border border-slate-200/70 group-hover:border-slate-200 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-[#101B35]">{skill.name}</span>
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: category.accent }}
                        />
                      </div>
                      {skill.context && (
                        <p className="text-xs text-slate-500 mt-1">{skill.context}</p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};