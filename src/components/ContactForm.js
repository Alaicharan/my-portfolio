import React, { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('Please fill all fields.');
      return;
    }
    // Here you can add email API or Firebase integration
    setStatus('Message sent successfully!');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="max-w-xl mx-auto p-8 my-10 relative z-10">
      <h2 className="text-4xl mb-8 font-semibold text-center text-white glow-pulse">Contact Me</h2>
      <div className="contact-form-3d bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid-pattern"></div>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col space-y-6 relative z-10">
          <div className="space-y-2">
            <label className="text-cyan-300 font-medium">Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-cyan-500/30 bg-slate-700/50 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all duration-300"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-cyan-300 font-medium">Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={form.email}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-cyan-500/30 bg-slate-700/50 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all duration-300"
              required
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-cyan-300 font-medium">Your Message</label>
            <textarea
              name="message"
              placeholder="Tell me about your project or just say hello!"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className="w-full p-4 rounded-xl border border-cyan-500/30 bg-slate-700/50 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none transition-all duration-300 resize-none"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="btn-3d w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-400 hover:to-blue-400 transition-all duration-300"
          >
            <span className="flex items-center justify-center">
              Send Message
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </span>
          </button>
          
          {status && (
            <div className={`text-center p-3 rounded-lg ${
              status.includes('successfully') 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {status}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
