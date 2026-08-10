import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface RequestTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RequestTourModal({ isOpen, onClose }: RequestTourModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      // Reset state when closed
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', phone: '', date: '', time: '', message: '' });
        setErrors({});
      }, 300);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.date) newErrors.date = 'Preferred date is required';
    if (!formData.time) newErrors.time = 'Preferred time is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Modal Content */}
      <div 
        className="relative z-10 w-full max-w-lg bg-background/10 backdrop-blur-xl border border-background/20 rounded-2xl shadow-2xl overflow-hidden transform-gpu transition-all duration-300 scale-100 opacity-100 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-background/70 hover:text-background transition-colors p-2 z-20"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="p-8 md:p-10 overflow-y-auto">
          {isSuccess ? (
            <div className="flex flex-col items-center justify-center text-center py-12 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-serif text-background mb-4 tracking-widest uppercase">Tour Request Received</h2>
              <p className="text-sm text-background/70 max-w-xs">
                Thank you. Our property team will contact you shortly to confirm your private tour.
              </p>
              <button 
                onClick={onClose}
                className="mt-8 px-8 py-3 bg-transparent border border-background/20 text-background text-xs font-semibold tracking-widest uppercase hover:bg-background/10 transition-all duration-300"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <h2 id="modal-title" className="text-2xl font-serif text-background mb-8 tracking-widest uppercase">
                Request a Private Tour
              </h2>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full Name *"
                    className={`w-full bg-background/5 border ${errors.name ? 'border-red-400' : 'border-background/20'} rounded-none px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors`}
                  />
                  {errors.name && <span className="text-red-400 text-xs mt-1 block">{errors.name}</span>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address *"
                      className={`w-full bg-background/5 border ${errors.email ? 'border-red-400' : 'border-background/20'} rounded-none px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors`}
                    />
                    {errors.email && <span className="text-red-400 text-xs mt-1 block">{errors.email}</span>}
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Phone Number *"
                      className={`w-full bg-background/5 border ${errors.phone ? 'border-red-400' : 'border-background/20'} rounded-none px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors`}
                    />
                    {errors.phone && <span className="text-red-400 text-xs mt-1 block">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full bg-background/5 border ${errors.date ? 'border-red-400' : 'border-background/20'} rounded-none px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors [&::-webkit-calendar-picker-indicator]:invert`}
                    />
                    {errors.date && <span className="text-red-400 text-xs mt-1 block">{errors.date}</span>}
                  </div>
                  <div>
                    <input 
                      type="time" 
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`w-full bg-background/5 border ${errors.time ? 'border-red-400' : 'border-background/20'} rounded-none px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors [&::-webkit-calendar-picker-indicator]:invert`}
                    />
                    {errors.time && <span className="text-red-400 text-xs mt-1 block">{errors.time}</span>}
                  </div>
                </div>

                <div>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message / Additional Requirements"
                    rows={3}
                    className="w-full bg-background/5 border border-background/20 rounded-none px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 w-full bg-background text-dark py-4 px-4 text-xs font-semibold tracking-widest uppercase hover:bg-accent hover:text-background transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Tour Request'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
