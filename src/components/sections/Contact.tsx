"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MapPin, Mail, MessageSquare, CheckCircle } from "lucide-react";
import { Linkedin, Instagram, Github } from "../ui/BrandIcons";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Partial<ContactFormData> = {};
    if (!form.name.trim()) tempErrors.name = "Name is required";
    
    if (!form.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      tempErrors.email = "Enter a valid email address";
    }

    if (!form.subject.trim()) tempErrors.subject = "Subject is required";
    if (!form.message.trim()) tempErrors.message = "Message cannot be empty";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    try {
      /* 
        ======================================================================
        BACKEND INTEGRATION PLACEHOLDER:
        ======================================================================
        To connect to an external email/backend service later, replace this
        simulated timeout with an API call:

        1. RESEND / NEXT.JS API ROUTE:
           const res = await fetch("/api/contact", {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify(form)
           });
           if (!res.ok) throw new Error("Submission failed");

        2. SUPABASE:
           const { error } = await supabase.from("contacts").insert([form]);
           if (error) throw error;
        ======================================================================
      */

      // Simulate submission delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error("Submission error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 overflow-hidden bg-brand-dark/40">
      {/* Background neon elements */}
      <div className="absolute top-1/4 right-0 h-96 w-96 glow-blob bg-brand-cyan/5 rounded-full" />
      <div className="absolute bottom-1/4 left-0 h-96 w-96 glow-blob bg-brand-violet/5 rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold uppercase tracking-widest text-brand-cyan mb-3"
          >
            GET IN TOUCH
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black mb-6 tracking-tight"
          >
            Connect With <span className="text-gradient">IEDC RIT</span>
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 text-base md:text-lg leading-relaxed font-medium"
          >
            Have a project, feedback, or custom startup idea you'd like to pitch? Drop us a message or find us at the RIT Kottayam campus.
          </motion.p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Info Card & Map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Card glowColor="cyan" className="flex flex-col gap-6 text-left p-6 md:p-8">
              <h4 className="text-lg font-bold text-white tracking-wide">Contact Details</h4>
              
              <div className="flex items-start gap-4 text-sm">
                <MapPin className="text-brand-cyan shrink-0 mt-1" size={18} />
                <div>
                  <p className="font-bold text-white">Innovation & Entrepreneurship Centre</p>
                  <p className="text-zinc-400 mt-1 leading-relaxed">
                    Rajiv Gandhi Institute of Technology (RIT), <br />
                    Velloor, Pampady, Kottayam, Kerala 686501
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <Mail className="text-brand-cyan shrink-0" size={18} />
                <div>
                  <p className="font-bold text-white">Email Address</p>
                  <a href="mailto:iedc@rit.ac.in" className="text-zinc-400 hover:text-white transition-colors mt-0.5 block">
                    iedc@rit.ac.in
                  </a>
                </div>
              </div>

              {/* Social Channels */}
              <div className="border-t border-white/5 pt-6 mt-2">
                <h5 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">Follow Our Sprints</h5>
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/5 text-zinc-400 hover:text-brand-cyan hover:bg-white/10 transition-colors"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/5 text-zinc-400 hover:text-brand-orange hover:bg-white/10 transition-colors"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-white/5 border border-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>
            </Card>

            {/* Styled Dark Mode Map */}
            <div className="relative rounded-3xl border border-white/5 bg-brand-card/40 overflow-hidden h-64 shadow-xl">
              <iframe
                title="RIT Kottayam Location Map"
                src="https://maps.google.com/maps?q=Rajiv%20Gandhi%20Institute%20of%20Technology,%20Kottayam&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="opacity-75 invert-[0.9] grayscale contrast-[1.2] hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7">
            <Card glowColor="violet" className="p-6 md:p-8 flex flex-col justify-center h-full">
              <AnimatePresence mode="wait">
                {!success ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 text-left"
                    noValidate
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Akshay Kumar"
                          className={inputStyle(!!errors.name)}
                        />
                        {errors.name && <p className="text-xs font-bold text-brand-orange mt-1">{errors.name}</p>}
                      </div>

                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="akshay@gmail.com"
                          className={inputStyle(!!errors.email)}
                        />
                        {errors.email && <p className="text-xs font-bold text-brand-orange mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Inquiry regarding KSUM Idea Grant"
                        className={inputStyle(!!errors.subject)}
                      />
                      {errors.subject && <p className="text-xs font-bold text-brand-orange mt-1">{errors.subject}</p>}
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Detail your questions, ideas, or proposal here..."
                        className={`${inputStyle(!!errors.message)} resize-none`}
                      />
                      {errors.message && <p className="text-xs font-bold text-brand-orange mt-1">{errors.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full flex items-center justify-center gap-2"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send size={14} />
                        </>
                      )}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 space-y-6"
                  >
                    <div className="flex justify-center">
                      <CheckCircle size={64} className="text-brand-cyan animate-bounce-slow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-white tracking-wide">Message Sent!</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mx-auto font-medium">
                        Thanks for reaching out! Your message was delivered successfully. A nodal officer or student lead will respond to your email shortly.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSuccess(false)}
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

// Input style helper
const inputStyle = (hasError: boolean) => {
  return `w-full px-5 py-3 rounded-2xl bg-white/5 border text-sm text-white focus:outline-none focus:ring-2 transition-all duration-300 font-medium placeholder-zinc-600 ${
    hasError
      ? "border-brand-orange/50 focus:ring-brand-orange/30 focus:border-brand-orange"
      : "border-white/5 focus:ring-brand-cyan/30 focus:border-brand-cyan"
  }`;
};

export default Contact;
