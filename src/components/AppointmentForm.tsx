'use client';

import React, { useState } from 'react';

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    purpose: 'Custom Bridal Set Design',
    date: '',
    time: '12:00 PM',
    notes: '',
  });

  const getTodayDateString = () => {
    return new Date().toISOString().split('T')[0];
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { id, value } = e.target;
    // Map element ids to state keys
    const fieldMap: { [key: string]: string } = {
      apptName: 'name',
      apptPhone: 'phone',
      apptPurpose: 'purpose',
      apptDate: 'date',
      apptTime: 'time',
      apptNotes: 'notes',
    };
    const stateKey = fieldMap[id];
    if (stateKey) {
      setFormData((prev) => ({
        ...prev,
        [stateKey]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, phone, purpose, date, time, notes } = formData;
    const finalNotes = notes.trim() !== '' ? notes : 'None';

    const apptMsg =
      `Hi Ikram Jewellers, I would like to schedule a VIP consultation booking:\n\n` +
      `• Client Name: ${name}\n` +
      `• Contact Phone: ${phone}\n` +
      `• Purpose: ${purpose}\n` +
      `• Proposed Date: ${date}\n` +
      `• Proposed Time: ${time}\n` +
      `• Special Notes: ${finalNotes}\n\n` +
      `Please confirm my slot availability. Thank you!`;

    window.open(
      `https://wa.me/923217624688?text=${encodeURIComponent(apptMsg)}`,
      '_blank'
    );

    // Reset Form
    setFormData({
      name: '',
      phone: '',
      purpose: 'Custom Bridal Set Design',
      date: '',
      time: '12:00 PM',
      notes: '',
    });
  };

  return (
    <div className="w-full bg-bg-card border border-gold-primary/10 rounded-lg p-8 shadow-xl">
      <h3 className="font-serif text-2xl text-gold-light tracking-wide mb-2">
        Schedule a VIP Appointment
      </h3>
      <p className="text-text-secondary text-sm font-light mb-6">
        Book a private consultation slot with our master jewelers for bespoke bridal sets or large valuations.
      </p>
      <div className="w-12 h-0.5 bg-gold-primary mb-8" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="apptName" className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            Full Name
          </label>
          <input
            type="text"
            id="apptName"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your name"
            required
            className="w-full px-4 py-2.5 bg-bg-secondary border border-border-primary/10 rounded text-sm text-text-primary placeholder-text-secondary/30 focus:outline-hidden focus:border-gold-primary transition-colors"
          />
        </div>

        {/* WhatsApp Number & Purpose */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="apptPhone" className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              WhatsApp Number
            </label>
            <input
              type="tel"
              id="apptPhone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="e.g. +923217624688"
              required
              className="w-full px-4 py-2.5 bg-bg-secondary border border-border-primary/10 rounded text-sm text-text-primary placeholder-text-secondary/30 focus:outline-hidden focus:border-gold-primary transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="apptPurpose" className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Purpose of Visit
            </label>
            <select
              id="apptPurpose"
              value={formData.purpose}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 bg-bg-secondary border border-border-primary/10 rounded text-sm text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
            >
              <option value="Custom Bridal Set Design">Custom Bridal Set Design</option>
              <option value="Bespoke Ring/Earrings">Bespoke Ring/Earrings</option>
              <option value="Gold Bar Purchase/Lock-in">Gold Bar Purchase/Lock-in</option>
              <option value="Gold Value Evaluation">Gold Valuation / Selling</option>
              <option value="General Showcase Viewing">Showroom Viewing</option>
            </select>
          </div>
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="apptDate" className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Preferred Date
            </label>
            <input
              type="date"
              id="apptDate"
              value={formData.date}
              onChange={handleInputChange}
              min={getTodayDateString()}
              required
              className="w-full px-4 py-2.5 bg-bg-secondary border border-border-primary/10 rounded text-sm text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="apptTime" className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Preferred Time
            </label>
            <select
              id="apptTime"
              value={formData.time}
              onChange={handleInputChange}
              required
              className="w-full px-4 py-2.5 bg-bg-secondary border border-border-primary/10 rounded text-sm text-text-primary focus:outline-hidden focus:border-gold-primary transition-colors"
            >
              <option value="12:00 PM">12:00 PM (Noon)</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="04:00 PM">04:00 PM</option>
              <option value="06:00 PM">06:00 PM</option>
              <option value="08:00 PM">08:00 PM</option>
            </select>
          </div>
        </div>

        {/* Special requests */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="apptNotes" className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
            Special Requests / Notes
          </label>
          <textarea
            id="apptNotes"
            value={formData.notes}
            onChange={handleInputChange}
            rows={3}
            placeholder="Any specific requirements..."
            className="w-full px-4 py-2.5 bg-bg-secondary border border-border-primary/10 rounded text-sm text-text-primary placeholder-text-secondary/30 focus:outline-hidden focus:border-gold-primary transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 mt-2 py-3 text-sm font-semibold uppercase tracking-wider text-text-dark bg-gold-gradient rounded border border-gold-light/20 hover:shadow-gold-glow transition-all duration-300 cursor-pointer"
        >
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.035-4.655l.388.23c1.551.921 3.426 1.408 5.54 1.409 5.56 0 10.083-4.52 10.087-10.081.002-2.694-1.045-5.228-2.951-7.136C17.25 1.859 14.72 .812 12.012.812 6.452.812 1.93 5.334 1.927 10.897c-.001 2.016.521 3.992 1.513 5.722l.248.432-1.004 3.666 3.408-.894z" />
          </svg>
          <span>Book Appointment via WhatsApp</span>
        </button>
      </form>
    </div>
  );
}
