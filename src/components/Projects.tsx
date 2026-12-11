import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wifi,
  Microscope,
  Radio,
  Users,
  UserCheck,
  Calendar,
  ArrowUpRight,
  X,
  CheckCircle2,
  Github,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types/portfolio';

const ProjectIllustration: React.FC<{ theme: ProjectItem['visualTheme'] }> = ({ theme }) => {
  if (theme === 'rover') {
    return (
      <div className="h-44 w-full bg-gradient-to-br from-[#101B35] via-[#18284D] to-[#367BFF] p-5 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between z-10">
          <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/10 text-[#22D3EE] border border-[#22D3EE]/30">
            ESP32 • PSO • RSSI Heatmap
          </span>
          <Wifi className="w-6 h-6 text-[#22D3EE]" />
        </div>
        {/* Concentric Signal Rings Visual */}
        <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full border border-[#22D3EE]/30 flex items-center justify-center">
          <div className="w-28 h-28 rounded-full border border-[#367BFF]/50 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-[#22D3EE]/20" />
          </div>
        </div>
        <p className="text-xs font-mono text-slate-200 z-10">
          Autonomous Indoor RF Coverage Optimization
        </p>
      </div>
    );
  }

  if (theme === 'cervifusion') {
    return (
      <div className="h-44 w-full bg-gradient-to-br from-[#101B35] via-[#241B4B] to-[#8B5CF6] p-5 flex flex-col justify-between relative overflow-hidden">
        <div className="flex items-center justify-between z-10">
          <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/10 text-purple-200 border border-purple-300/30">
            EfficientNet-B0 + ViT • Grad-CAM
          </span>
          <Microscope className="w-6 h-6 text-purple-200" />
        </div>
        <div className="grid grid-cols-6 gap-1.5 opacity-30 my-auto">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={`h-4 rounded ${i % 3 === 0 ? 'bg-[#22D3EE]' : 'bg-purple-300'}`}
            />
          ))}
        </div>
        <p className="text-xs font-mono text-slate-200 z-10">
          Attention-Fused Medical Image Classification
        </p>
      </div>
    );
  }

  return (
    <div className="h-44 w-full bg-gradient-to-br from-[#101B35] via-[#0F2C4C] to-[#0891B2] p-5 flex flex-col justify-between relative overflow-hidden">
      <div className="flex items-center justify-between z-10">
        <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-white/10 text-[#22D3EE] border border-[#22D3EE]/30">
          Arduino • Laser Diode • Solar Rx
        </span>
        <Radio className="w-6 h-6 text-[#22D3EE]" />
      </div>
      {/* Optical Beam Line */}
      <div className="my-auto flex items-center gap-2 z-10">
        <span className="w-3 h-3 rounded-full bg-red-400 shadow-[0_0_12px_#f87171]" />
        <div className="h-[2px] flex-1 bg-gradient-to-r from-red-400 via-[#22D3EE] to-amber-300" />
        <span className="w-4 h-4 rounded bg-amber-300/80 border border-white/40" />
      </div>
      <p className="text-xs font-mono text-slate-200 z-10">
        Salt-Water Optical Audio & Data Transceiver
      </p>
    </div>
  );
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-20 bg-[#101B35] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] font-semibold">
              04 • Engineering Portfolio
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-white">
              Academic & Technical Projects
            </h2>
          </div>
          <p className="text-sm text-slate-300 max-w-md">
            Click any project card to inspect system architecture, team contribution, and key
            technical features.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer rounded-2xl bg-[#18284D]/80 border border-white/10 hover:border-[#22D3EE]/60 overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#367BFF]/20"
            >
              <div>
                <ProjectIllustration theme={project.visualTheme} />
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                    <span>{project.period}</span>
                    <span>Team: {project.teamSize}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white group-hover:text-[#22D3EE] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#101B35] text-[#22D3EE] border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-white">
                  <span>Inspect Project Details</span>
                  <ArrowUpRight className="w-4 h-4 text-[#22D3EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#101B35] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="relative">
                <ProjectIllustration theme={selectedProject.visualTheme} />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#101B35]/80 text-white hover:bg-[#101B35] flex items-center justify-center"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-mono font-semibold text-[#367BFF] uppercase">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[#101B35] mt-1">
                    {selectedProject.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#367BFF]" />
                      {selectedProject.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#8B5CF6]" />
                      Team Size: {selectedProject.teamSize}
                    </span>
                    {selectedProject.guide && (
                      <span className="inline-flex items-center gap-1.5">
                        <UserCheck className="w-4 h-4 text-emerald-600" />
                        Project Guide: {selectedProject.guide}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider text-slate-500 mb-2">
                    System Overview
                  </h4>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {selectedProject.fullOverview}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider text-[#101B35] mb-1.5">
                    Role & Contribution
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div>
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider text-slate-500 mb-2.5">
                    Documented Key Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#367BFF] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display font-bold text-sm uppercase tracking-wider text-slate-500 mb-2">
                    Technologies & Hardware Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono font-medium px-3 py-1 rounded-lg bg-[#367BFF]/10 text-[#101B35] border border-[#367BFF]/25"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.githubUrl ? (
                  <div className="pt-2">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#101B35] text-white text-sm font-semibold hover:bg-[#18284D]"
                    >
                      <Github className="w-4 h-4" />
                      View Source Repository
                    </a>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    Repository link not listed on resume — editable in src/data/portfolioData.ts
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};