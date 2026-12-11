import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import { CertificateItem } from '../types/portfolio';

interface CertificatesGalleryProps {
  certificates: CertificateItem[];
}

export const CertificatesGallery: React.FC<CertificatesGalleryProps> = ({ certificates }) => {
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);

  const getCertificateUrl = (certificate: CertificateItem) =>
    `${import.meta.env.BASE_URL}${certificate.filePath}`;

  const isPdf = (certificate: CertificateItem) => /\.pdf$/i.test(certificate.filePath);

  return (
    <section id="certificates" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#367BFF] font-semibold">
            07 â€¢ Verified Credentials
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#101B35]">
            Certifications & Achievements
          </h2>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
            View certificates and achievements earned through academic, technical, and professional programs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => {
            const certificateUrl = getCertificateUrl(cert);

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                className="group rounded-2xl bg-slate-50 border border-slate-200/90 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-[#367BFF]/40 transition-all"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => !isPdf(cert) && setLightboxCert(cert)}
                    aria-label={`View ${cert.title}`}
                    className="relative block w-full h-48 bg-gradient-to-br from-[#101B35] via-[#18284D] to-[#263C73] overflow-hidden"
                    disabled={isPdf(cert)}
                  >
                    {isPdf(cert) ? (
                      <div className="h-full flex flex-col items-center justify-center text-white">
                        <Award className="w-10 h-10 text-[#22D3EE] mb-2" />
                        <span className="text-xs font-mono uppercase tracking-wider">PDF Certificate</span>
                      </div>
                    ) : (
                      <img
                        src={certificateUrl}
                        alt={cert.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    {cert.scoreOrBadge && (
                      <span className="absolute top-3 left-3 text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-emerald-500 text-white shadow">
                        {cert.scoreOrBadge}
                      </span>
                    )}
                  </button>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#367BFF] font-semibold mb-1.5">
                      <span>{cert.issuer}</span>
                      <span className="shrink-0">{cert.date}</span>
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#101B35] leading-snug">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  {isPdf(cert) ? (
                    <a
                      href={certificateUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#101B35] text-white hover:bg-[#18284D] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[#22D3EE]" />
                      View Certificate
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxCert(cert)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#101B35] text-white hover:bg-[#18284D] transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#22D3EE]" />
                      View Certificate
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {lightboxCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxCert(null)}
            className="fixed inset-0 z-50 bg-[#0A1122]/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="bg-white rounded-2xl max-w-5xl w-full overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#101B35] text-white">
                <div>
                  <h3 className="font-display font-bold text-lg">{lightboxCert.title}</h3>
                  <p className="text-xs text-slate-300 font-mono">
                    {lightboxCert.issuer} â€¢ {lightboxCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg hover:bg-white/10 text-slate-200 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 sm:p-6 bg-slate-100 flex items-center justify-center max-h-[80vh] overflow-auto">
                <img
                  src={getCertificateUrl(lightboxCert)}
                  alt={lightboxCert.title}
                  className="max-h-[70vh] w-auto rounded-lg shadow-lg object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
