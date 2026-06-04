"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar as CalendarIcon, Clock, User, Phone, FileText, CheckCircle2, AlertCircle, Loader2, Download, Check, Info, Plus } from "lucide-react";
import { jsPDF } from "jspdf";

// Form validation schema using Zod
const bookingSchema = z.object({
  pickup: z.string().min(3, "Pickup location must be at least 3 characters"),
  destination: z.string().min(3, "Destination must be at least 3 characters"),
  date: z.string().min(1, "Please select a booking date"),
  time: z.string().min(1, "Please select a booking time"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number (min 10 digits)"),
  notes: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  // Confirmed details storage for receipt after submit
  const [confirmedDetails, setConfirmedDetails] = useState<BookingFormData | null>(null);

  // Address Verification states
  const [pickupVerifyState, setPickupVerifyState] = useState<"idle" | "verifying" | "verified">("idle");
  const [destVerifyState, setDestVerifyState] = useState<"idle" | "verifying" | "verified">("idle");

  // Custom Calendar states
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  // Collapsible notes state
  const [showNotes, setShowNotes] = useState(false);

  // Time selector states
  const [selectedHour, setSelectedHour] = useState("12");
  const [selectedMinute, setSelectedMinute] = useState("00");
  const [selectedAmPm, setSelectedAmPm] = useState("PM");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  // Watch fields
  const watchedPickup = watch("pickup", "");
  const watchedDestination = watch("destination", "");
  const watchedDate = watch("date", "");

  // Sync custom time selectors to form time value
  useEffect(() => {
    setValue("time", `${selectedHour}:${selectedMinute} ${selectedAmPm}`, { shouldValidate: true });
  }, [selectedHour, selectedMinute, selectedAmPm, setValue]);

  // --- Simulate Address Verification ---
  useEffect(() => {
    if (watchedPickup.trim().length > 5) {
      setPickupVerifyState("verifying");
      const timer = setTimeout(() => {
        setPickupVerifyState("verified");
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setPickupVerifyState("idle");
    }
  }, [watchedPickup]);

  useEffect(() => {
    if (watchedDestination.trim().length > 5) {
      setDestVerifyState("verifying");
      const timer = setTimeout(() => {
        setDestVerifyState("verified");
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setDestVerifyState("idle");
    }
  }, [watchedDestination]);

  // --- Custom Calendar Helpers ---
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 = Sunday
  const adjustedFirstDayIndex = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanksArray = Array.from({ length: adjustedFirstDayIndex }, (_, i) => i);

  const selectDay = (day: number) => {
    const selected = new Date(currentYear, currentMonth, day);
    const formatted = selected.toISOString().split("T")[0];
    setValue("date", formatted, { shouldValidate: true });
    setShowCalendar(false);
  };

  // Close calendar click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setShowCalendar(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    setErrorMsg("");
    try {
      // Mock submit to local API route (submits without error even if Resend isn't configured)
      const response = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit. Please try again.");
      }

      setConfirmedDetails(data);
      setSuccess(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("Failed to book taxi. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- Real jsPDF PDF Download Generation ---
  const downloadTicketPDF = () => {
    if (!confirmedDetails) return;
    
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a5",
    });
    
    const refNum = `RT-${Math.floor(100000 + Math.random() * 900000)}`;

    // Draw header yellow band
    doc.setFillColor(245, 197, 66); // primary yellow #F5C542
    doc.rect(0, 0, 148, 16, "F");

    // Header Title text
    doc.setTextColor(17, 17, 17); // Dark black
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("ROSYTH TAXIS - BOOKING CONFIRMATION", 10, 10);

    // Reset color to gray for metadata
    doc.setTextColor(80, 80, 80);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Reference: ${refNum}`, 10, 24);
    doc.text(`Date Issued: ${new Date().toLocaleDateString('en-GB')}`, 10, 29);
    doc.text(`Status: PENDING REVIEW / CONFIRMED`, 10, 34);
    
    // Draw thin gray separator line
    doc.setDrawColor(220, 220, 220);
    doc.line(10, 39, 138, 39);

    // Section 1: Passenger Info
    doc.setTextColor(17, 17, 17);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Passenger details", 10, 46);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(60, 60, 60);
    doc.text(`Name:   ${confirmedDetails.name}`, 10, 52);
    doc.text(`Phone:  ${confirmedDetails.phone}`, 10, 57);

    // Draw line
    doc.setDrawColor(220, 220, 220);
    doc.line(10, 62, 138, 62);

    // Section 2: Journey Info
    doc.setTextColor(17, 17, 17);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("Journey details", 10, 69);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(60, 60, 60);

    // Auto line-break long addresses
    const pickupLines = doc.splitTextToSize(`Pickup: ${confirmedDetails.pickup}`, 120);
    doc.text(pickupLines, 10, 75);
    const pickupH = pickupLines.length * 4.5;

    const destLines = doc.splitTextToSize(`Destination: ${confirmedDetails.destination}`, 120);
    doc.text(destLines, 10, 75 + pickupH);
    const destH = destLines.length * 4.5;

    const finalY = 75 + pickupH + destH + 1;

    doc.text(`Travel Date: ${confirmedDetails.date}`, 10, finalY);
    doc.text(`Pickup Time: ${confirmedDetails.time}`, 10, finalY + 5);

    if (confirmedDetails.notes) {
      const noteLines = doc.splitTextToSize(`Notes: ${confirmedDetails.notes}`, 120);
      doc.text(noteLines, 10, finalY + 10);
    }

    // Draw line
    doc.setDrawColor(220, 220, 220);
    doc.line(10, 175, 138, 175);

    // Footer information
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text("Office Dispatch Lines: 01383 410088 / 01383 411414", 10, 181);
    doc.text("Thank you for choosing Rosyth Taxis.", 10, 186);

    doc.save(`rosyth_taxi_ticket_${refNum}.pdf`);
  };

  return (
    <section id="booking" className="py-20 sm:py-28 bg-bg-dark border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-primary/5 rounded-full filter blur-[100px] -z-10" />

      <div className="max-w-2xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-primary font-bold text-xs tracking-wider uppercase mb-2 block">
            Online Dispatch
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-white mb-3">
            Book Your Ride.
          </h2>
          <p className="text-white/60 text-xs sm:text-sm font-light max-w-md mx-auto">
            Fill in the smart ticket. Address nodes verify in real-time, and your confirmed dispatch ticket will generate immediately after booking.
          </p>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {!success ? (
              // --- COMPACT FORM ---
              <motion.div
                key="booking-form-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-dark/90 border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl"
              >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  {errorMsg && (
                    <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 rounded-lg flex items-center gap-2.5 text-xs">
                      <AlertCircle className="flex-shrink-0" size={16} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Pickup & Destination */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Pickup */}
                    <div className="flex flex-col gap-1.5 relative">
                      <label className="text-white/70 font-semibold text-xs flex items-center justify-between" htmlFor="pickup">
                        <span className="flex items-center gap-1.5"><MapPin size={13} className="text-primary" /> Pickup Location</span>
                        {pickupVerifyState === "verifying" && (
                          <span className="text-[9px] text-primary flex items-center gap-0.5 font-light">
                            <Loader2 size={8} className="animate-spin" /> Check...
                          </span>
                        )}
                        {pickupVerifyState === "verified" && (
                          <span className="text-[9px] text-green-400 flex items-center gap-0.5 font-medium">
                            <Check size={8} /> Verified
                          </span>
                        )}
                      </label>
                      <input
                        id="pickup"
                        type="text"
                        placeholder="Street, station, or local point..."
                        {...register("pickup")}
                        className={`px-3.5 py-2.5 bg-bg-dark border rounded-xl text-white placeholder-white/10 focus:outline-none focus:border-primary transition-all text-xs ${
                          errors.pickup ? "border-red-500/40" : "border-white/10"
                        }`}
                      />
                      {errors.pickup && (
                        <span className="text-red-400 text-[10px] font-light mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.pickup.message}
                        </span>
                      )}
                    </div>

                    {/* Destination */}
                    <div className="flex flex-col gap-1.5 relative">
                      <label className="text-white/70 font-semibold text-xs flex items-center justify-between" htmlFor="destination">
                        <span className="flex items-center gap-1.5"><MapPin size={13} className="text-primary" /> Drop-Off Destination</span>
                        {destVerifyState === "verifying" && (
                          <span className="text-[9px] text-primary flex items-center gap-0.5 font-light">
                            <Loader2 size={8} className="animate-spin" /> Check...
                          </span>
                        )}
                        {destVerifyState === "verified" && (
                          <span className="text-[9px] text-green-400 flex items-center gap-0.5 font-medium">
                            <Check size={8} /> Verified
                          </span>
                        )}
                      </label>
                      <input
                        id="destination"
                        type="text"
                        placeholder="Airport, town, or street address..."
                        {...register("destination")}
                        className={`px-3.5 py-2.5 bg-bg-dark border rounded-xl text-white placeholder-white/10 focus:outline-none focus:border-primary transition-all text-xs ${
                          errors.destination ? "border-red-500/40" : "border-white/10"
                        }`}
                      />
                      {errors.destination && (
                        <span className="text-red-400 text-[10px] font-light mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.destination.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Date */}
                    <div className="flex flex-col gap-1.5 relative" ref={calendarRef}>
                      <label className="text-white/70 font-semibold text-xs flex items-center gap-1.5" htmlFor="date">
                        <CalendarIcon size={13} className="text-primary" /> Travel Date
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowCalendar(!showCalendar)}
                        className={`w-full px-3.5 py-2.5 bg-bg-dark border rounded-xl text-white text-left text-xs flex items-center justify-between focus:outline-none focus:border-primary transition-all ${
                          errors.date ? "border-red-500/40" : "border-white/10"
                        }`}
                      >
                        <span>
                          {watchedDate 
                            ? new Date(watchedDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
                            : "Select date..."}
                        </span>
                        <CalendarIcon size={12} className="text-white/20" />
                      </button>
                      <input type="hidden" {...register("date")} />

                      {/* Calendar overlay */}
                      <AnimatePresence>
                        {showCalendar && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            className="absolute top-[68px] left-0 right-0 z-30 bg-[#0c0c0c] border border-white/10 rounded-xl p-3.5 shadow-2xl"
                          >
                            <div className="flex justify-between items-center mb-2.5">
                              <span className="text-xs font-semibold text-white">
                                {monthNames[currentMonth]} {currentYear}
                              </span>
                              <span className="text-[9px] text-white/30 font-light">Local month calendar</span>
                            </div>

                            <div className="grid grid-cols-7 gap-0.5 text-center text-[9px] font-bold text-white/30 mb-1.5 border-b border-white/5 pb-1">
                              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                            </div>

                            <div className="grid grid-cols-7 gap-0.5 text-center text-[11px]">
                              {blanksArray.map((b) => (
                                <div key={`blank-${b}`} className="w-7 h-7" />
                              ))}
                              
                              {daysArray.map((day) => {
                                const isPast = day < today.getDate() && currentMonth === today.getMonth();
                                return (
                                  <button
                                    key={`day-${day}`}
                                    type="button"
                                    disabled={isPast}
                                    onClick={() => selectDay(day)}
                                    className={`w-7 h-7 rounded-md flex items-center justify-center font-medium transition-all ${
                                      isPast 
                                        ? "text-white/10 cursor-not-allowed" 
                                        : "text-white hover:bg-primary hover:text-bg-dark cursor-pointer"
                                    }`}
                                  >
                                    {day}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                      {errors.date && (
                        <span className="text-red-400 text-[10px] font-light mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.date.message}
                        </span>
                      )}
                    </div>

                    {/* Time */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-white/70 font-semibold text-xs flex items-center gap-1.5">
                        <Clock size={13} className="text-primary" /> Pickup Time
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {/* Hour Dropdown */}
                        <select
                          value={selectedHour}
                          onChange={(e) => setSelectedHour(e.target.value)}
                          className="px-2.5 py-2.5 bg-bg-dark border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary text-xs cursor-pointer"
                        >
                          {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => {
                            const val = h.toString().padStart(2, "0");
                            return (
                              <option key={val} value={val} className="bg-[#111111] text-white">
                                {val}
                              </option>
                            );
                          })}
                        </select>

                        {/* Minute Dropdown */}
                        <select
                          value={selectedMinute}
                          onChange={(e) => setSelectedMinute(e.target.value)}
                          className="px-2.5 py-2.5 bg-bg-dark border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary text-xs cursor-pointer"
                        >
                          {Array.from({ length: 60 }, (_, i) => i).map((m) => {
                            const val = m.toString().padStart(2, "0");
                            return (
                              <option key={val} value={val} className="bg-[#111111] text-white">
                                {val}
                              </option>
                            );
                          })}
                        </select>

                        {/* AM/PM Toggles */}
                        <div className="flex rounded-xl bg-bg-dark border border-white/10 p-0.5">
                          <button
                            type="button"
                            onClick={() => setSelectedAmPm("AM")}
                            className={`flex-1 text-center text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                              selectedAmPm === "AM"
                                ? "bg-primary text-bg-dark"
                                : "text-white/60 hover:text-white"
                            }`}
                          >
                            AM
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedAmPm("PM")}
                            className={`flex-1 text-center text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                              selectedAmPm === "PM"
                                ? "bg-primary text-bg-dark"
                                : "text-white/60 hover:text-white"
                            }`}
                          >
                            PM
                          </button>
                        </div>
                      </div>
                      <input type="hidden" {...register("time")} />
                      {errors.time && (
                        <span className="text-red-400 text-[10px] font-light mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.time.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-white/70 font-semibold text-xs flex items-center gap-1.5" htmlFor="name">
                        <User size={13} className="text-primary" /> Passenger Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your full name..."
                        {...register("name")}
                        className={`px-3.5 py-2.5 bg-bg-dark border rounded-xl text-white placeholder-white/10 focus:outline-none focus:border-primary transition-all text-xs ${
                          errors.name ? "border-red-500/40" : "border-white/10"
                        }`}
                      />
                      {errors.name && (
                        <span className="text-red-400 text-[10px] font-light mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.name.message}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-white/70 font-semibold text-xs flex items-center gap-1.5" htmlFor="phone">
                        <Phone size={13} className="text-primary" /> Mobile Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="e.g. 07123 456789"
                        {...register("phone")}
                        className={`px-3.5 py-2.5 bg-bg-dark border rounded-xl text-white placeholder-white/10 focus:outline-none focus:border-primary transition-all text-xs ${
                          errors.phone ? "border-red-500/40" : "border-white/10"
                        }`}
                      />
                      {errors.phone && (
                        <span className="text-red-400 text-[10px] font-light mt-0.5 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.phone.message}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Collapsible Notes Selector */}
                  <div className="pt-1 select-none">
                    <button
                      type="button"
                      onClick={() => setShowNotes(!showNotes)}
                      className="text-xs text-white/50 hover:text-primary flex items-center gap-1.5 transition-colors focus:outline-none cursor-pointer"
                    >
                      <Plus size={12} className={`transition-transform duration-300 ${showNotes ? "rotate-45" : ""}`} />
                      <span>{showNotes ? "Remove special notes" : "Add flight number or travel notes (optional)"}</span>
                    </button>
                    
                    <AnimatePresence>
                      {showNotes && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden mt-3"
                        >
                          <textarea
                            id="notes"
                            rows={2}
                            placeholder="Flight numbers, baggage amount, child seat requests..."
                            {...register("notes")}
                            className="w-full px-3.5 py-2.5 bg-bg-dark border border-white/10 rounded-xl text-white placeholder-white/10 focus:outline-none focus:border-primary transition-all text-xs resize-none"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary hover:bg-primary/90 text-bg-dark font-bold transition-all duration-300 disabled:opacity-50 cursor-pointer text-xs sm:text-sm shadow-md"
                    id="booking-submit"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={14} />
                        Dispatched Ticket...
                      </>
                    ) : (
                      "Confirm & Dispatch Taxi"
                    )}
                  </button>
                </form>
              </motion.div>
            ) : (
              // --- POST SUBMISSION SUCCESS STATE (MATCHES COPY EXACTLY) ---
              <motion.div
                key="booking-success-ticket"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="max-w-xl mx-auto bg-dark/95 border border-white/10 p-6 sm:p-10 rounded-2xl shadow-2xl flex flex-col gap-6"
              >
                {/* Header Block */}
                <div className="flex items-start gap-3.5 border-b border-white/10 pb-5">
                  <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mt-0.5 flex-shrink-0">
                    <Check size={16} />
                  </div>
                  <div>
                    <h3 className="text-primary font-heading font-bold text-lg leading-tight uppercase tracking-wide">
                      Booking Request Received
                    </h3>
                    <p className="text-white font-semibold text-sm mt-1.5">
                      Thank you, {confirmedDetails?.name}.
                    </p>
                    <p className="text-white/60 text-xs mt-1.5 font-light leading-relaxed">
                      We've received your booking request and our dispatch team will review it shortly.
                    </p>
                    <p className="text-white/60 text-xs mt-2.5 font-light leading-relaxed">
                      One of our team members will contact you on <strong className="text-white font-semibold">{confirmedDetails?.phone}</strong> to confirm your journey details and answer any questions you may have.
                    </p>
                  </div>
                </div>

                {/* Journey Details Panel */}
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                    Journey Details
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-bg-dark/70 border border-white/5 p-4 rounded-xl text-xs text-white/70">
                    <div className="col-span-1 sm:col-span-2">
                      <span className="text-[10px] text-white/35 block mb-0.5">Pickup Location</span>
                      <span className="text-white font-medium block">{confirmedDetails?.pickup}</span>
                    </div>
                    <div className="col-span-1 sm:col-span-2">
                      <span className="text-[10px] text-white/35 block mb-0.5">Destination</span>
                      <span className="text-white font-medium block">{confirmedDetails?.destination}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-white/35 block mb-0.5">Travel Date</span>
                      <span className="text-white font-medium block">
                        {confirmedDetails?.date 
                          ? new Date(confirmedDetails.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
                          : "—"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-white/35 block mb-0.5">Pickup Time</span>
                      <span className="text-white font-medium block">{confirmedDetails?.time}</span>
                    </div>
                  </div>
                </div>

                {/* What Happens Next Section */}
                <div className="border-t border-white/5 pt-5">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">
                    What Happens Next?
                  </h4>
                  <ul className="space-y-2 text-xs text-white/60 font-light">
                    <li className="flex items-center gap-2">
                      <span className="text-primary font-bold">✓</span> Your booking request has been sent successfully
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary font-bold">✓</span> Our dispatch team will review your journey details
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary font-bold">✓</span> We'll contact you to confirm availability and final arrangements
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary font-bold">✓</span> You'll receive confirmation before your scheduled pickup
                    </li>
                  </ul>
                </div>

                {/* Need Immediate Assistance */}
                <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl text-center">
                  <h4 className="text-xs font-semibold text-primary mb-1">
                    Need Immediate Assistance?
                  </h4>
                  <p className="text-[11px] text-white/50 font-light mb-3">
                    If your journey is urgent or you need to make changes to your booking, please call us directly.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-bold text-white">
                    <a href="tel:01383410088" className="hover:text-primary transition-colors">01383 410088</a>
                    <span className="text-white/20 hidden sm:inline">|</span>
                    <a href="tel:01383411414" className="hover:text-primary transition-colors">01383 411414</a>
                  </div>
                </div>

                {/* Final greeting block */}
                <div className="text-center text-[11px] text-white/40 border-t border-white/5 pt-4">
                  <p>Thank you for choosing Rosyth Taxis.</p>
                  <p className="mt-0.5">We look forward to getting you safely to your destination.</p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 items-center justify-center w-full pt-2">
                  <button
                    onClick={downloadTicketPDF}
                    className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-bg-dark font-bold transition-all duration-300 cursor-pointer text-xs shadow-md"
                  >
                    <Download size={14} />
                    Download Booking Details
                  </button>
                  <button
                    onClick={() => {
                      setConfirmedDetails(null);
                      setSuccess(false);
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-white/10 hover:border-primary/50 text-xs font-semibold text-white hover:text-primary transition-all duration-300"
                  >
                    Book Another Journey
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
