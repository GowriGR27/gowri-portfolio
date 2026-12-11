import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Upload,
  Eye,
  Plus,
  X,
  Trash2,
  Image as ImageIcon,
  CheckCircle,
} from 'lucide-react';
import { CertificateItem } from '../types/portfolio';
import { compressImageFile } from '../utils/storage';

interface CertificatesGalleryProps {
  certificates: CertificateItem[];
  onUpdateCertificates: (updated: CertificateItem[]) => void;
}

export const CertificatesGallery: React.FC<CertificatesGalleryProps> = ({
  certificates,
  onUpdateCertificates,
}) => {
  const [lightboxCert, setLightboxCert] = useState<CertificateItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Form state for adding a brand-new certificate card
  const [newTitle, setNewTitle] = useState('');
  const [newIssuer, setNewIssuer] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newBadge, setNewBadge] = useState('');
  const [newImageData, setNewImageData] = useState<string | undefined>(undefined);

  // Hidden file input for attaching/replacing image on an existing card
  const cardFileInputRef = useRef<HTMLInputElement | null>(null);
  const [targetCertId, setTargetCertId] = useState<string | null>(null);

  const handleAttachToExisting = (certId: string) => {
    setTargetCertId(certId);
    cardFileInputRef.current?.click();
  };

  const onExistingFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !targetCertId) return;
    const compressed = await compressImageFile(file, 1600, 0.86);
    const updated = certificates.map((c) =>
      c.id === targetCertId ? { ...c, imageDataUrl: compressed } : c
    );
    onUpdateCertificates(updated);
    e.target.value = '';
    setTargetCertId(null);
  };

  const handleNewModalImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImageFile(file, 1600, 0.86);
    setNewImageData(compressed);
  };

  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newIssuer.trim() || !newDate.trim()) return;

    const newItem: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: newTitle.trim(),
      issuer: newIssuer.trim(),
      date: newDate.trim(),
      scoreOrBadge: newBadge.trim() || undefined,
      imageDataUrl: newImageData,
      isCustom: true,
    };

    onUpdateCertificates([newItem, ...certificates]);
    setNewTitle('');
    setNewIssuer('');
    setNewDate('');
    setNewBadge('');
    setNewImageData(undefined);
    setShowAddModal(false);
  };

  const handleDeleteCertificate = (id: string) => {
    onUpdateCertificates(certificates.filter((c) => c.id !== id));
    if (lightboxCert?.id === id) setLightboxCert(null);
  };

  return (
    <section id="certificates" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#367BFF] font-semibold">
              07 • Verified Credentials
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#101B35]">
              Certifications & Achievements
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
              Upload scanned copies or digital images directly onto any certificate card below, or
              add new credentials. Uploaded images remain saved in your browser automatically.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#367BFF] to-[#8B5CF6] hover:opacity-95 shadow-md shadow-[#367BFF]/20 shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add New Certificate
          </button>
        </div>

        {/* Hidden shared file picker for existing cards */}
        <input
          ref={cardFileInputRef}
          type="file"
          accept="image/*"
          onChange={onExistingFileSelected}
          className="hidden"
        />

        {/* Certificate Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="group rounded-2xl bg-slate-50 border border-slate-200/90 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-[#367BFF]/40 transition-all"
            >
              <div>
                {/* Preview Thumbnail / Styled Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-[#101B35] via-[#18284D] to-[#263C73] overflow-hidden flex items-center justify-center">
                  {cert.imageDataUrl ? (
                    <img
                      src={cert.imageDataUrl}
                      alt={cert.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="p-6 text-center flex flex-col items-center">
                      <div className="w-12 h-12 rounded-xl bg-white/10 border border-[#22D3EE]/30 flex items-center justify-center mb-2.5">
                        <Award className="w-6 h-6 text-[#22D3EE]" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#22D3EE]">
                        Certificate Placeholder
                      </span>
                      <p className="text-xs text-slate-300 mt-1">
                        Click “Upload Image” to attach scan
                      </p>
                    </div>
                  )}

                  {cert.scoreOrBadge && (
                    <span className="absolute top-3 left-3 text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-emerald-500 text-white shadow">
                      {cert.scoreOrBadge}
                    </span>
                  )}

                  {cert.isCustom && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCertificate(cert.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-lg bg-red-600/90 text-white hover:bg-red-600"
                      title="Remove custom certificate"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Metadata */}
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs font-mono text-[#367BFF] font-semibold mb-1.5">
                    <span>{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#101B35] leading-snug">
                    {cert.title}
                  </h3>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setLightboxCert(cert)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#101B35] text-white hover:bg-[#18284D] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 text-[#22D3EE]" />
                  View Certificate
                </button>

                <button
                  type="button"
                  onClick={() => handleAttachToExisting(cert.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-[#101B35] hover:border-[#367BFF] hover:text-[#367BFF] transition-colors"
                  title="Upload or replace certificate image"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {cert.imageDataUrl ? 'Replace' : 'Upload Image'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN LIGHTBOX PREVIEW */}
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
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-4 bg-[#101B35] text-white">
                <div>
                  <h3 className="font-display font-bold text-lg">{lightboxCert.title}</h3>
                  <p className="text-xs text-slate-300 font-mono">
                    {lightboxCert.issuer} • {lightboxCert.date}
                    {lightboxCert.scoreOrBadge ? ` • ${lightboxCert.scoreOrBadge}` : ''}
                  </p>
                </div>
                <button
                  onClick={() => setLightboxCert(null)}
                  className="p-2 rounded-lg hover:bg-white/10 text-slate-200 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 bg-slate-100 flex flex-col items-center justify-center min-h-[360px] max-h-[75vh] overflow-auto">
                {lightboxCert.imageDataUrl ? (
                  <img
                    src={lightboxCert.imageDataUrl}
                    alt={lightboxCert.title}
                    className="max-h-[65vh] w-auto rounded-lg shadow-lg object-contain"
                  />
                ) : (
                  <div className="text-center max-w-md py-10 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#367BFF]/10 text-[#367BFF] flex items-center justify-center mx-auto">
                      <ImageIcon className="w-8 h-8" />
                    </div>
                    <h4 className="font-display font-bold text-lg text-[#101B35]">
                      No Certificate Image Uploaded Yet
                    </h4>
                    <p className="text-sm text-slate-600">
                      Upload a PNG, JPG, or WebP scan of this certificate to display it in full
                      resolution here.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const id = lightboxCert.id;
                        setLightboxCert(null);
                        handleAttachToExisting(id);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#367BFF] text-white text-sm font-semibold hover:bg-[#2563EB]"
                    >
                      <Upload className="w-4 h-4" />
                      Upload Certificate Image Now
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ADD NEW CERTIFICATE MODAL */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAddCertificate}
              className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="font-display font-bold text-xl text-[#101B35]">
                  Add New Certificate
                </h3>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Certificate Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., VLSI Design Workshop"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#367BFF]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    Issuing Organization *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., NPTEL / IEEE"
                    value={newIssuer}
                    onChange={(e) => setNewIssuer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#367BFF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                    Completion Date *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., September 2026"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#367BFF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Score or Credential Badge (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., Score: 90/100 or Elite + Silver"
                  value={newBadge}
                  onChange={(e) => setNewBadge(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#367BFF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                  Certificate Image (Optional — can also upload later)
                </label>
                <label className="flex items-center justify-center gap-2 w-full p-4 rounded-xl border-2 border-dashed border-slate-300 hover:border-[#367BFF] cursor-pointer text-sm text-slate-600">
                  {newImageData ? (
                    <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      Image attached and ready
                    </span>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 text-[#367BFF]" />
                      <span>Choose PNG / JPG certificate image</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleNewModalImage}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#367BFF] to-[#8B5CF6]"
                >
                  Save to Gallery
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};