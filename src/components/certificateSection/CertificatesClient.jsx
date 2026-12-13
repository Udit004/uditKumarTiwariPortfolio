"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, Eye, X, ShieldCheck, Calendar } from "lucide-react";

const CertificatesClient = ({ certificates }) => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className="group relative flex flex-col justify-between rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md p-6 hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/20"
          >
            {/* Top accent line */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

            <div>
              {/* Icon + Category */}
              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 group-hover:scale-105 transition-transform duration-300">
                  <Award size={24} />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 text-xs font-medium border border-purple-500/20">
                  <ShieldCheck size={13} />
                  {cert.category}
                </span>
              </div>

              {/* Title & Issuer */}
              <h3 className="text-xl font-bold text-white mb-1.5 group-hover:text-purple-200 transition-colors">
                {cert.title}
              </h3>
              <p className="text-xs font-medium uppercase tracking-wider text-cyan-300/80 mb-2">
                {cert.issuer}
              </p>
              {cert.date && (
                <p className="inline-flex items-center gap-1.5 text-xs text-gray-400 mb-3">
                  <Calendar size={12} className="text-purple-400" />
                  {cert.date}
                </p>
              )}

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                {cert.description}
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2 border-t border-white/10">
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 justify-center inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-gradient-to-r from-purple-500 to-blue-600 text-white text-sm font-medium hover:opacity-90 transition"
              >
                <ExternalLink size={15} />
                View Certificate
              </a>
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Preview ${cert.title}`}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-white/15 text-gray-300 text-sm font-medium hover:bg-white/10 hover:text-white transition cursor-pointer"
              >
                <Eye size={15} />
                Preview
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-slate-950/95 shadow-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Award size={18} className="text-purple-400" />
                  <h4 className="text-base font-semibold text-white">
                    {selectedCert.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/20 border border-purple-500/30 text-purple-200 text-xs font-medium hover:bg-purple-500/30 transition"
                  >
                    <ExternalLink size={13} />
                    Open in Drive
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close preview"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="w-full h-[70vh] bg-slate-900">
                <iframe
                  src={selectedCert.previewUrl}
                  title={selectedCert.title}
                  className="w-full h-full border-0"
                  allow="autoplay"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CertificatesClient;
