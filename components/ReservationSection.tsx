'use client';

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  User,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Utensils,
} from "lucide-react";

export default function ReservationSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "19:00",
    guests: "2",
    notes: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<typeof formData | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    setIsSubmitted(false);

    try {
      const payloadToSend = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        date: formData.date,
        time: formData.time,
        guests: formData.guests,
        notes: formData.notes.trim(),
        createdAt: new Date().toISOString(),
      };

      console.log('Submitting to API...', payloadToSend);

      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadToSend),
      });

      const result = await res.json().catch(() => null);

      if (!res.ok || !result || result.success === false) {
        const errorDetails = result?.error || `Server responded with status code ${res.status}`;
        console.error("[Frontend] Reservation submission failed:", errorDetails);
        setErrorMessage(errorDetails);
        setIsSubmitted(false);
        return;
      }

      console.log("[Frontend] Reservation submitted successfully!");
      setSubmittedData(formData);
      setIsSubmitted(true);
    } catch (error: any) {
      console.error("[Frontend] Network or fetch exception submitting reservation:", error);
      setIsSubmitted(false);
      setErrorMessage(
        error.message || "Unable to submit reservation. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
    setErrorMessage(null);
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "19:00",
      guests: "2",
      notes: "",
    });
  };

  // Min date helper for datepicker (today's date)
  const today = new Date().toISOString().split("T")[0];

  return (
    <section
      id="reservation"
      className="relative bg-[#05111D] text-[#F8F1E8] py-20 lg:py-28 px-6 sm:px-12 lg:px-16 overflow-hidden scroll-mt-20 lg:scroll-mt-28"
    >
      {/* Background Decorative Glows */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C97745]/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#8FA3A2]/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#C97745]/15 border border-[#C97745]/30">
            <Utensils className="w-4 h-4 text-[#C97745]" />
            <span className="text-xs font-sans tracking-[0.25em] uppercase text-[#D8C4A0] font-semibold">
              Table Reservation
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight leading-[1.15]">
            Book your <span className="italic text-[#C97745]">table with us</span>
          </h2>

          <p className="font-sans text-base sm:text-lg text-white/80 font-light leading-relaxed">
            Join us for an unforgettable Mediterranean dining experience by the coast.
            Reserve your table in advance and let us prepare for your visit.
          </p>
        </div>

        {/* Form Container / Success Message Card */}
        <div className="bg-[#0A1A2B]/80 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          {isSubmitted && submittedData ? (
            /* Success State Confirmation */
            <div className="text-center py-10 px-4 space-y-6 animate-scale-in">
              <div className="w-16 h-16 bg-[#C97745]/20 border border-[#C97745] rounded-full flex items-center justify-center mx-auto text-[#C97745]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                  Reservation Request Received!
                </h3>
                <p className="font-sans text-white/80 text-sm sm:text-base max-w-md mx-auto">
                  Thank you, <strong className="text-[#D8C4A0]">{submittedData.name}</strong>. We have received your booking details and will confirm your table shortly.
                </p>
              </div>

              {/* Summary Details Badge */}
              <div className="bg-[#05111D]/80 border border-white/10 rounded-2xl p-6 max-w-md mx-auto text-left space-y-3 font-sans text-sm text-white/90">
                <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                  <span>Booking Summary</span>
                  <Sparkles className="w-4 h-4 text-[#C97745]" />
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Date & Time:</span>
                  <span className="font-medium">{submittedData.date} at {submittedData.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Guests:</span>
                  <span className="font-medium">{submittedData.guests} {parseInt(submittedData.guests, 10) === 1 ? "Guest" : "Guests"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Contact Phone:</span>
                  <span className="font-medium">{submittedData.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Email:</span>
                  <span className="font-medium">{submittedData.email}</span>
                </div>
                {submittedData.notes && (
                  <div className="pt-2 border-t border-white/10">
                    <span className="text-white/60 block mb-1">Notes / Preferences:</span>
                    <p className="italic text-white/80 bg-white/5 p-2.5 rounded-lg text-xs">
                      &quot;{submittedData.notes}&quot;
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C97745] text-white hover:bg-[#B36537] transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-white"
                >
                  Make Another Reservation
                </button>
              </div>
            </div>
          ) : (
            /* Reservation Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {errorMessage && (
                <div className="bg-red-500/10 border border-red-500/40 rounded-2xl p-4 flex items-start space-x-3 text-red-200 text-sm animate-fade-in">
                  <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-semibold text-red-300">Submission Error</strong>
                    <span>{errorMessage}</span>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="res-name" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                    Full Name <span className="text-[#C97745]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      id="res-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Maria Papadopoulou"
                      className="w-full pl-10 pr-4 py-3 bg-[#05111D]/90 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#C97745] focus:ring-1 focus:ring-[#C97745] text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label htmlFor="res-email" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                    Email Address <span className="text-[#C97745]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      id="res-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. maria@example.com"
                      className="w-full pl-10 pr-4 py-3 bg-[#05111D]/90 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#C97745] focus:ring-1 focus:ring-[#C97745] text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label htmlFor="res-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                    Phone Number <span className="text-[#C97745]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Phone className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      id="res-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +30 691 234 5678"
                      className="w-full pl-10 pr-4 py-3 bg-[#05111D]/90 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#C97745] focus:ring-1 focus:ring-[#C97745] text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Number of Guests */}
                <div className="space-y-2">
                  <label htmlFor="res-guests" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                    Guests <span className="text-[#C97745]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Users className="w-4 h-4" />
                    </div>
                    <select
                      id="res-guests"
                      name="guests"
                      required
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-[#05111D]/90 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#C97745] focus:ring-1 focus:ring-[#C97745] text-sm transition-all appearance-none cursor-pointer"
                    >
                      <option value="1" className="bg-[#05111D]">1 Person</option>
                      <option value="2" className="bg-[#05111D]">2 People</option>
                      <option value="3" className="bg-[#05111D]">3 People</option>
                      <option value="4" className="bg-[#05111D]">4 People</option>
                      <option value="5" className="bg-[#05111D]">5 People</option>
                      <option value="6" className="bg-[#05111D]">6 People</option>
                      <option value="7" className="bg-[#05111D]">7 People</option>
                      <option value="8" className="bg-[#05111D]">8+ People (Large Party)</option>
                    </select>
                  </div>
                </div>

                {/* Date Selection */}
                <div className="space-y-2">
                  <label htmlFor="res-date" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                    Date <span className="text-[#C97745]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <input
                      type="date"
                      id="res-date"
                      name="date"
                      required
                      min={today}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-[#05111D]/90 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#C97745] focus:ring-1 focus:ring-[#C97745] text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Time Selection */}
                <div className="space-y-2">
                  <label htmlFor="res-time" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                    Time <span className="text-[#C97745]">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                      <Clock className="w-4 h-4" />
                    </div>
                    <select
                      id="res-time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-[#05111D]/90 border border-white/20 rounded-xl text-white focus:outline-none focus:border-[#C97745] focus:ring-1 focus:ring-[#C97745] text-sm transition-all appearance-none cursor-pointer"
                    >
                      <option value="17:00" className="bg-[#05111D]">5:00 PM</option>
                      <option value="17:30" className="bg-[#05111D]">5:30 PM</option>
                      <option value="18:00" className="bg-[#05111D]">6:00 PM</option>
                      <option value="18:30" className="bg-[#05111D]">6:30 PM</option>
                      <option value="19:00" className="bg-[#05111D]">7:00 PM</option>
                      <option value="19:30" className="bg-[#05111D]">7:30 PM</option>
                      <option value="20:00" className="bg-[#05111D]">8:00 PM</option>
                      <option value="20:30" className="bg-[#05111D]">8:30 PM</option>
                      <option value="21:00" className="bg-[#05111D]">9:00 PM</option>
                      <option value="21:30" className="bg-[#05111D]">9:30 PM</option>
                      <option value="22:00" className="bg-[#05111D]">10:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notes / Dietary Restrictions / Special Requests */}
              <div className="space-y-2">
                <label htmlFor="res-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#D8C4A0]">
                  Notes & Special Requests
                </label>
                <div className="relative">
                  <div className="absolute top-3.5 left-3.5 flex items-start pointer-events-none text-white/40">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <textarea
                    id="res-notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Let us know about dietary restrictions, allergies, seating preferences, or special occasions..."
                    className="w-full pl-10 pr-4 py-3 bg-[#05111D]/90 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#C97745] focus:ring-1 focus:ring-[#C97745] text-sm transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-white/60 font-sans">
                  <span className="text-[#C97745]">*</span> Mandatory fields required for reservation setup.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-4 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C97745] text-white hover:bg-[#B36537] active:bg-[#A0582D] transition-all duration-200 shadow-xl hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-white disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center space-x-2">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Processing...</span>
                    </span>
                  ) : (
                    <span>Confirm Reservation</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
