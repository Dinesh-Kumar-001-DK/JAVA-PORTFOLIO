import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiCheckCircle, FiAlertCircle, FiSend } from 'react-icons/fi';
import MagneticButton from '../common/MagneticButton';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        state: 'error',
        text: 'Please fill out your name, email address, and message.',
      });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    setStatus({ state: 'submitting', text: '' });

    if (!serviceId || !templateId || !publicKey) {
      // Graceful demo fallback when EmailJS env vars are not configured locally yet
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus({
        state: 'success',
        text: 'Message validated in preview mode! Add your EmailJS keys in .env to enable live email delivery.',
      });
      setFormData(initialForm);
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject || 'Portfolio Inquiry',
          message: formData.message,
        },
        { publicKey }
      );
      setStatus({
        state: 'success',
        text: 'Thank you! Your message has been delivered successfully.',
      });
      setFormData(initialForm);
    } catch {
      setStatus({
        state: 'error',
        text: 'Something went wrong while sending. Please try again or email directly.',
      });
    }
  };

  const inputClasses =
    'w-full rounded-2xl border border-white/10 bg-[#141414] px-4 py-3.5 text-sm text-white placeholder-[#676767] transition-colors focus:border-[#5b78f6] focus:outline-none';

  return (
    <div className="bento-card p-6 sm:p-9">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
          Let&apos;s work <span className="text-[#5b78f6]">together.</span>
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[#9f9f9f]">
              Name *
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Jane Doe"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[#9f9f9f]">
              Email *
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="jane@company.com"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[#9f9f9f]">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Junior Java Developer Role / Project Collaboration"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[#9f9f9f]">
            Your Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about your product goals, timeline, and scope..."
            className={inputClasses}
          />
        </div>

        {status.text && (
          <div
            role="status"
            aria-live="polite"
            className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs sm:text-sm ${
              status.state === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
            }`}
          >
            {status.state === 'success' ? (
              <FiCheckCircle className="h-4 w-4 shrink-0" />
            ) : (
              <FiAlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <div className="pt-2">
          <MagneticButton
            type="submit"
            disabled={status.state === 'submitting'}
            className="w-full py-3.5 sm:w-auto sm:px-8"
          >
            <FiSend className="h-4 w-4" />
            {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
          </MagneticButton>
        </div>
      </form>
    </div>
  );
}
