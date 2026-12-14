import React from 'react';
import { X } from 'lucide-react';
import BirthForm from './BirthForm';

export default function BirthFormModal({ isOpen, onClose, onSubmit, isCalculating }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-xl overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 z-30 w-9 h-9 rounded-full bg-obsidian border border-starlight-gold/40 text-starlight-gold flex items-center justify-center hover:bg-starlight-gold hover:text-obsidian transition-colors shadow-2xl"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Form Container */}
        <BirthForm onSubmit={onSubmit} isCalculating={isCalculating} />
      </div>
    </div>
  );
}
