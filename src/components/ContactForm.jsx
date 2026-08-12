import { useState } from 'react';
import axios from 'axios';
import { trackEvent } from '../utils/analytics';

function ContactForm() {
  // State to store form input values
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  // State to track loading, success, and error states
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  /**
   * Handle input change - updates form state as user types
   * @param {Event} event - Input change event
   */
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  /**
   * Validate form fields before submission
   * @returns {boolean} - True if all required fields are filled
   */
  const validateForm = () => {
    // Check if all required fields are filled
    if (!form.name.trim()) {
      setError('Full name is required');
      return false;
    }
    if (!form.email.trim()) {
      setError('Email is required');
      return false;
    }
    // Basic email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!form.phone.trim()) {
      setError('Phone number is required');
      return false;
    }
    if (!form.subject.trim()) {
      setError('Subject is required');
      return false;
    }
    if (!form.message.trim()) {
      setError('Message is required');
      return false;
    }
    return true;
  };

  /**
   * Handle form submission - sends data to backend API
   * @param {Event} event - Form submit event
   */
  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validate form before submitting
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Send form data to backend API
      const response = await axios.post('http://localhost:5000/api/contacts', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.subject,
        message: form.message
      });

      // If successful, show success message and clear form
      if (response.data.success) {
        trackEvent('submit_contact_form', 'Form', form.subject);
        setSubmitted(true);
        // Clear form after success
        setForm({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        // Hide success message after 5 seconds
        setTimeout(() => {
          setSubmitted(false);
        }, 5000);
      }
    } catch (err) {
      // Show error message if request fails
      const errorMessage = err.response?.data?.message || 'Failed to send message. Please try again.';
      setError(errorMessage);
      console.error('Error submitting form:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-glow">
      <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Send us a message</p>
      <h2 className="mt-3 text-2xl font-semibold text-white">Let's plan your next trip</h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">We respond within hours, every day of the week.</p>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
        {/* Name and Email Fields */}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm">
            <span className="text-slate-300">Full name *</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              disabled={loading}
              placeholder="John Doe"
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </label>

          <label className="space-y-2 text-sm">
            <span className="text-slate-300">Email *</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              disabled={loading}
              placeholder="john@example.com"
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </label>
        </div>

        {/* Phone and Subject Fields */}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm">
            <span className="text-slate-300">Phone *</span>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              disabled={loading}
              placeholder="9876543210"
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </label>

          <label className="space-y-2 text-sm">
            <span className="text-slate-300">Subject *</span>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              disabled={loading}
              placeholder="Trip Inquiry"
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </label>
        </div>

        {/* Message Field */}
        <label className="space-y-2 text-sm">
          <span className="text-slate-300">Message *</span>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            disabled={loading}
            rows="5"
            placeholder="Tell us about your travel plans..."
            className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-[#0B3A6E] focus:ring-2 focus:ring-[#0B3A6E]/20 disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </label>

        {/* Error Message Display */}
        {error && (
          <div className="rounded-3xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-200 flex items-start gap-3">
            <span className="text-lg">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Success Message Display */}
        {submitted && (
          <div className="rounded-3xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-200 flex items-start gap-3">
            <span className="text-lg">✓</span>
            <span>Thank you! Your message has been received. We will get back to you soon.</span>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B3A6E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1769c5] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#0B3A6E]"
        >
          {loading ? (
            <>
              {/* Loading Spinner */}
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
