import { useState } from 'react';
import { X, Github, Linkedin, Globe, Mail, Phone, MapPin, GraduationCap, User, BookOpen } from 'lucide-react';

const DeveloperInfoModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-md mx-4 rounded-2xl shadow-2xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button onClick={onClose} className="absolute top-3 right-3 text-white/60 hover:text-white transition-colors">
          <X size={20} />
        </button>

        {/* Header */}
        <div className="px-6 pt-6 pb-4 text-center border-b border-white/10">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center text-2xl"
            style={{ background: 'linear-gradient(135deg, #6C3AED, #A855F7)' }}>
            👨‍💻
          </div>
          <h2 className="text-xl font-extrabold text-white">Hari Krishna Anem</h2>
          <p className="text-sm text-indigo-300 flex items-center justify-center gap-1 mt-1">
            <GraduationCap size={14} /> B.Tech (CSIT)
          </p>
          <p className="text-xs text-indigo-400 flex items-center justify-center gap-1 mt-1">
            <MapPin size={12} /> Hyderabad, India
          </p>
        </div>

        {/* Contact */}
        <div className="px-6 py-4 space-y-2.5 border-b border-white/10">
          <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">📞 Contact</h3>
          <a href="tel:+919885699666" className="flex items-center gap-3 text-sm text-white/90 hover:text-white transition-colors">
            <Phone size={15} className="text-indigo-400" /> +91 9885699666
          </a>
          <a href="mailto:anemharikrishna@gmail.com" className="flex items-center gap-3 text-sm text-white/90 hover:text-white transition-colors">
            <Mail size={15} className="text-indigo-400" /> anemharikrishna@gmail.com
          </a>
        </div>

        {/* Links */}
        <div className="px-6 py-4 space-y-2.5">
          <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">🔗 Links</h3>
          {[
            { icon: Github, label: 'GitHub', url: 'https://github.com/HariKrishna-9885699666' },
            { icon: Linkedin, label: 'LinkedIn', url: 'https://linkedin.com/in/anemharikrishna' },
            { icon: BookOpen, label: 'Blog', url: 'https://hashnode.com/@HariKrishna-9885699666' },
            { icon: Globe, label: 'Portfolio', url: 'https://harikrishna.is-a-good.dev' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-white/90 hover:text-white transition-colors"
            >
              <link.icon size={15} className="text-indigo-400" />
              <span className="flex-1">{link.label}</span>
              <span className="text-xs text-indigo-500 truncate max-w-[200px]">{link.url.replace('https://', '')}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeveloperInfoModal;
