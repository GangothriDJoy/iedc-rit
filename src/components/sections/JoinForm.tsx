"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, User, Mail, Phone, Code, Link as LinkIcon, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  department: string;
  year: string;
  interests: string;
  portfolio: string;
}

export const JoinForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    interests: "",
    portfolio: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Partial<FormData> = {};
    if (!formData.name.trim()) tempErrors.name = "Full Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-+]/g, ""))) {
      tempErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (!formData.department) tempErrors.department = "Please select a department";
    if (!formData.year) tempErrors.year = "Please select your year of study";
    if (!formData.interests) tempErrors.interests = "Please select your primary interest";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      /* 
        ======================================================================
        BACKEND INTEGRATION PLACEHOLDER:
        ======================================================================
        To connect to an external backend service later, you can replace this
        simulated timeout with an API call or direct SDK invocation:

        1. RESEND / NEXT.JS API ROUTE:
           const res = await fetch("/api/join", {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify(formData)
           });
           if (!res.ok) throw new Error("Submission failed");

        2. SUPABASE:
           const { data, error } = await supabase
             .from("recruits")
             .insert([formData]);
           if (error) throw error;

        3. FIREBASE:
           const docRef = await addDoc(collection(db, "recruits"), formData);

        4. GOOGLE SHEETS (via web app URL):
           const res = await fetch(process.env.NEXT_PUBLIC_SHEETS_WEBHOOK_URL, {
             method: "POST",
             body: JSON.stringify(formData)
           });
        ======================================================================
      */

      // Simulate submission delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setIsSuccess(true);
      
      // Fire confetti burst!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#06b6d4", "#3b82f6", "#8b5cf6", "#ff5722"],
      });
    } catch (err) {
      console.error("Submission error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="join" className="relative py-24 px-4 overflow-hidden bg-brand-dark/20 bg-grid-pattern">
      {/* Background neon elements */}
      <div className="absolute top-1/2 right-1/4 h-[500px] w-[500px] rounded-full glow-blob bg-brand-cyan/5" />
      <div className="absolute bottom-1/4 left-1/4 h-[400px] w-[400px] rounded-full glow-blob bg-brand-violet/5 animate-pulse-slow" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Recruitment Text */}
          <div className="lg:col-span-5 text-left flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-brand-cyan text-xs font-bold uppercase tracking-widest self-start">
              <Sparkles size={12} className="animate-pulse" />
              <span>RECRUITMENT 2026</span>
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight">
              Become a Builder. <br />
              Become a Founder. <br />
              Become the <span className="text-gradient">Future</span>.
            </h2>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-medium">
              We look for passion, curiosity, and high agency. Whether you code, design, write, model, or organize, there's a space for you to lead at IEDC RIT.
            </p>
            <div className="flex flex-col gap-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider mt-4">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand-cyan" />
                <span>24/7 Co-working MakerSpace</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand-violet" />
                <span>KSUM Funding Pitch Channels</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand-orange" />
                <span>State & National Hackathons</span>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-7">
            <Card glowColor="cyan" className="p-6 md:p-8 relative min-h-[500px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="join-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5 text-left"
                    noValidate
                  >
                    {/* Name field */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Akshay Kumar"
                          className={uiInputStyle(!!errors.name)}
                        />
                      </div>
                      {errors.name && <p className="text-xs font-bold text-brand-orange mt-1">{errors.name}</p>}
                    </div>

                    {/* Email & Phone Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Email Address</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="akshay@gmail.com"
                            className={uiInputStyle(!!errors.email)}
                          />
                        </div>
                        {errors.email && <p className="text-xs font-bold text-brand-orange mt-1">{errors.email}</p>}
                      </div>
                      
                      {/* Phone */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">WhatsApp Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="9876543210"
                            className={uiInputStyle(!!errors.phone)}
                          />
                        </div>
                        {errors.phone && <p className="text-xs font-bold text-brand-orange mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Department & Year Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Department */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Department</label>
                        <select
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          className={uiSelectStyle(!!errors.department)}
                        >
                          <option value="">Select Dept</option>
                          <option value="CSE">Computer Science</option>
                          <option value="ECE">Electronics & Comm.</option>
                          <option value="EEE">Electrical & Electronics</option>
                          <option value="ME">Mechanical Engg.</option>
                          <option value="CE">Civil Engg.</option>
                          <option value="B.Arch">Architecture</option>
                        </select>
                        {errors.department && <p className="text-xs font-bold text-brand-orange mt-1">{errors.department}</p>}
                      </div>

                      {/* Year of study */}
                      <div className="space-y-1">
                        <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Year of Study</label>
                        <select
                          name="year"
                          value={formData.year}
                          onChange={handleChange}
                          className={uiSelectStyle(!!errors.year)}
                        >
                          <option value="">Select Year</option>
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="4th Year">4th Year</option>
                        </select>
                        {errors.year && <p className="text-xs font-bold text-brand-orange mt-1">{errors.year}</p>}
                      </div>
                    </div>

                    {/* Primary Interest */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Primary Interest</label>
                      <div className="relative">
                        <Code className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                        <select
                          name="interests"
                          value={formData.interests}
                          onChange={handleChange}
                          className={uiSelectStyle(!!errors.interests, true)}
                        >
                          <option value="">Select Domain</option>
                          <option value="Software Dev">Software Dev & Web3</option>
                          <option value="Hardware IoT">Hardware & IoT Robotics</option>
                          <option value="UI UX Design">UI/UX Figma Design</option>
                          <option value="Entrepreneurship">Business Model & Entrepreneurship</option>
                          <option value="Content PR">Content Writing & Event PR</option>
                        </select>
                      </div>
                      {errors.interests && <p className="text-xs font-bold text-brand-orange mt-1">{errors.interests}</p>}
                    </div>

                    {/* Portfolio Link */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold uppercase tracking-wider text-zinc-400">Portfolio / GitHub / LinkedIn</label>
                      <div className="relative">
                        <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                        <input
                          type="url"
                          name="portfolio"
                          value={formData.portfolio}
                          onChange={handleChange}
                          placeholder="https://myportfolio.com"
                          className={uiInputStyle(false)}
                        />
                      </div>
                    </div>

                    {/* Submit button */}
                    <Button
                      type="submit"
                      variant="primary"
                      className="w-full flex items-center justify-center gap-2 mt-4"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <span>Apply Now</span>
                          <Send size={14} />
                        </>
                      )}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="flex justify-center">
                      <CheckCircle2 size={64} className="text-brand-cyan animate-bounce-slow" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-extrabold text-white tracking-wide">Application Received!</h3>
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mx-auto font-medium">
                        Welcome to the future of innovation at RIT. Our ExeCom will review your portfolio and details and contact you via WhatsApp shortly.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setIsSuccess(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          department: "",
                          year: "",
                          interests: "",
                          portfolio: "",
                        });
                      }}
                    >
                      Submit Another Form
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

// CSS Style Helpers
const uiInputStyle = (hasError: boolean) => {
  return `w-full pl-11 pr-4 py-3 rounded-2xl bg-white/5 border text-sm text-white focus:outline-none focus:ring-2 transition-all duration-300 font-medium placeholder-zinc-600 ${
    hasError
      ? "border-brand-orange/50 focus:ring-brand-orange/30 focus:border-brand-orange"
      : "border-white/5 focus:ring-brand-cyan/30 focus:border-brand-cyan"
  }`;
};

const uiSelectStyle = (hasError: boolean, hasIcon = false) => {
  return `w-full ${hasIcon ? "pl-11" : "pl-4"} pr-10 py-3 rounded-2xl bg-brand-dark border text-sm text-white focus:outline-none focus:ring-2 transition-all duration-300 font-medium appearance-none ${
    hasError
      ? "border-brand-orange/50 focus:ring-brand-orange/30 focus:border-brand-orange"
      : "border-white/5 focus:ring-brand-cyan/30 focus:border-brand-cyan"
  }`;
};

export default JoinForm;
