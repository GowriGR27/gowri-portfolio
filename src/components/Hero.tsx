
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Camera,
  RotateCcw,
  MapPin,
  Sparkles,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { compressImageFile } from '../utils/storage';

interface HeroProps {
  profileImage: string | null;
  onUpdateProfileImage: (dataUrl: string | null) => void;
}

export const Hero: React.FC<HeroProps> = ({
  profileImage,
  onUpdateProfileImage,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const compressed = await compressImageFile(file, 900, 0.9);
    onUpdateProfileImage(compressed);

    // Allow selecting the same image again
    e.target.value = '';
  };

  // Resume is served directly from the public folder
  const resumeUrl = `${import.meta.env.BASE_URL}${PERSONAL_INFO.resumeFileName}`;

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#101B35] text-white"
    >
      {/* Subtle animated gradient orbs & technical grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.32, 0.22] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-[#367BFF] blur-[130px] pointer-events-none"
      />

      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 right-0 w-[460px] h-[460px] rounded-full bg-[#8B5CF6] blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#22D3EE]/30 text-[#22D3EE] text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Academic & Technical Portfolio • 2026</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                {PERSONAL_INFO.fullName}
              </h1>

              <p className="text-xl sm:text-2xl font-display font-bold bg-gradient-to-r from-[#22D3EE] via-[#367BFF] to-[#8B5CF6] bg-clip-text text-transparent">
                {PERSONAL_INFO.professionalTitle}
              </p>

              <p className="text-sm sm:text-base font-mono text-slate-300">
                {PERSONAL_INFO.degreeSubtitle}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-200 font-medium border-l-2 border-[#22D3EE] pl-4">
              “{PERSONAL_INFO.tagline}”
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#367BFF] to-[#8B5CF6] hover:shadow-lg hover:shadow-[#367BFF]/35 transition-all"
              >
                View My Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* Direct GitHub Pages Resume Download */}
              <a
                href={resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-sm transition-all"
              >
                <Download className="w-4 h-4 text-[#22D3EE]" />
                Download Resume
              </a>
            </div>

            {/* Quick Metadata Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-400 border-t border-white/10">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#22D3EE]" />
                {PERSONAL_INFO.location}
              </span>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#367BFF]" />
                LinkedIn Profile
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#8B5CF6]" />
                {PERSONAL_INFO.email}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Profile Photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative group">

              {/* Outer Gradient Glow Ring */}
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#22D3EE] via-[#367BFF] to-[#8B5CF6] opacity-75 blur-md group-hover:opacity-100 transition-opacity duration-500" />

              {/* Circular Frame */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-1.5 bg-gradient-to-tr from-[#22D3EE] via-[#367BFF] to-[#8B5CF6]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#18284D] flex flex-col items-center justify-center relative">

                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Gowri GR Portrait"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-b from-[#18284D] to-[#101B35]">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#367BFF]/30 to-[#8B5CF6]/30 border border-[#22D3EE]/40 flex items-center justify-center mb-3">
                        <span className="font-display text-3xl font-extrabold text-[#22D3EE]">
                          GG
                        </span>
                      </div>

                      <p className="text-sm font-semibold text-white">
                        Your Photograph Here
                      </p>

                      <p className="text-xs text-slate-400 mt-1 max-w-[190px]">
                        Click “Upload Photo” below to add your headshot
                      </p>
                    </div>
                  )}

                  {/* Hover Overlay Button */}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute inset-0 bg-[#101B35]/75 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 text-white cursor-pointer"
                  >
                    <Camera className="w-7 h-7 text-[#22D3EE]" />
                    <span className="text-xs font-semibold tracking-wide uppercase">
                      {profileImage ? 'Replace Photograph' : 'Upload Photograph'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Accessible Photo Controls */}
            <div className="mt-5 flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-slate-200 transition-colors"
              >
                <Camera className="w-3.5 h-3.5 text-[#22D3EE]" />
                {profileImage ? 'Change Photo' : 'Upload Photo'}
              </button>

              {profileImage && (
                <button
                  type="button"
                  onClick={() => onUpdateProfileImage(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-400/20 text-red-300 transition-colors"
                  title="Reset to placeholder"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
