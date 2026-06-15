import React, { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Users, Flame, Tag, CheckCircle, AlertCircle } from 'lucide-react';
import { FundraiserEvent } from '../types';

interface EventsProps {
  onAddToast: (msg: string, type: 'success' | 'error' | 'info') => void;
}

export default function Events({ onAddToast }: EventsProps) {
  const [events, setEvents] = useState<FundraiserEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<FundraiserEvent | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tickets: '1'
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [bookingSuccess]); // Refetch event ticket counts on changes

  const handleBookClick = (event: FundraiserEvent) => {
    setSelectedEvent(event);
    setBookingError('');
    setBookingSuccess(false);
    setFormData({ name: '', email: '', phone: '', tickets: '1' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError('');

    if (!formData.name || !formData.email || !formData.phone || !formData.tickets) {
      return setBookingError('Please enter all details.');
    }

    const ticketCount = parseInt(formData.tickets, 10);
    if (isNaN(ticketCount) || ticketCount < 1 || ticketCount > 10) {
      return setBookingError('You can reserve between 1 and 10 spots only.');
    }

    setBookingLoading(true);
    try {
      const resp = await fetch('/api/events/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: selectedEvent?.id,
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          tickets: ticketCount
        })
      });

      const body = await resp.json();
      if (resp.ok) {
        setBookingSuccess(true);
        onAddToast('Event pass reserved successfully!', 'success');
      } else {
        setBookingError(body.error || 'Booking failed');
        onAddToast(body.error || 'Failed to book tickets', 'error');
      }
    } catch {
      setBookingError('Full-stack connection error.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="space-y-20 pb-20 dark:bg-zinc-950 dark:text-gray-150 transition-colors duration-300 animate-in fade-in duration-500">
      
      {/* 1. HERO CHARTER */}
      <section className="bg-slate-50/50 py-16 text-center dark:bg-zinc-900/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">Charity Calendar</span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white pb-1 font-display">Fundraiser Drives & Campaigns</h1>
          <p className="text-sm sm:text-base text-slate-550 dark:text-zinc-350 max-w-xl mx-auto leading-relaxed font-normal">
            Attend city-wide marathons, buy eco-friendly items at our design exhibition, or help plant micro forests during state holidays.
          </p>
        </div>
      </section>

      {/* 2. ACTIONS DISPLAY */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-96 bg-slate-50 dark:bg-zinc-900/50 animate-pulse rounded-3xl"></div>
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="p-12 border border-dashed rounded-3xl text-center text-slate-400 font-mono text-xs">
            No active fundraiser campaign matches found. Check back later!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in duration-300">
            {events.map((event) => {
              const ticketsLeft = event.capacity - event.registeredCount;
              return (
                <div
                  key={event.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-100 dark:border-zinc-805 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Image banner */}
                  <div className="h-48 relative overflow-hidden shrink-0">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-550"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 text-slate-900 dark:bg-zinc-900 px-2.5 py-1 text-[10px] font-extrabold rounded-lg uppercase tracking-wider shadow border border-slate-150 font-mono">
                      {event.category}
                    </div>
                  </div>

                  {/* Core details */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight font-display line-clamp-2">
                        {event.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-zinc-350 leading-relaxed font-normal line-clamp-3">
                        {event.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-100 dark:border-zinc-850">
                      <div className="flex items-center gap-2 text-slate-650 dark:text-zinc-300 leading-none">
                        <Calendar className="h-3.5 w-3.5 text-emerald-600 hover:scale-110 transition-transform" />
                        <span>Date: <strong className="font-display font-medium text-slate-800 dark:text-white">{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong></span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-650 dark:text-zinc-300 leading-none">
                        <Clock className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Hours: <strong>{event.time}</strong></span>
                      </div>
                      <div className="flex items-start gap-2 text-slate-650 dark:text-zinc-300 leading-none">
                        <MapPin className="h-3.5 w-3.5 text-emerald-600 mt-0.5 shrink-0" />
                        <span className="truncate">Spots: {event.location}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-zinc-850 flex items-center justify-between text-xs">
                      {ticketsLeft <= 0 ? (
                        <span className="text-rose-500 font-bold uppercase tracking-wider bg-rose-500/10 px-2 py-1 rounded-md">Fully Booked</span>
                      ) : (
                        <span className="text-slate-500 dark:text-zinc-400 font-semibold flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-emerald-600" />
                          Spots Left: <strong className="text-emerald-600">{ticketsLeft} / {event.capacity}</strong>
                        </span>
                      )}

                      <button
                        onClick={() => handleBookClick(event)}
                        disabled={ticketsLeft <= 0}
                        className="px-5 py-2.5 rounded-full font-bold text-[11px] text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 active:scale-95 transition-all cursor-pointer shadow-md font-display"
                        id={`event-register-${event.id}`}
                      >
                        Reserve Pass
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. EVENT BOOKING POPUP DRAWER */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-md border border-slate-200 rounded-3xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-250 dark:border-zinc-805">
            
            {bookingSuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="h-14 w-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white font-display">Registration Verified!</h3>
                <p className="text-xs text-slate-550 dark:text-zinc-300 leading-relaxed max-w-xs mx-auto">
                  Thank you, <span className="font-bold text-slate-900 dark:text-white">{formData.name}</span>! Your entry ticket reservation (<span className="font-bold text-emerald-600">{formData.tickets} tickets</span>) for **{selectedEvent.title}** has been generated. Ensure to carry a copy of this confirmation pass over phone.
                </p>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-full text-xs font-bold cursor-pointer font-display"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleRegistrationSubmit} className="p-6 sm:p-8 space-y-4 text-left" id="event-booking-submit-form">
                <div className="border-b border-slate-150 pb-3 flex justify-between items-start gap-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-600 dark:text-emerald-450 font-mono">Event Ticket Checkout</span>
                    <h3 className="text-base font-black text-slate-900 dark:text-white max-w-[280px] break-words font-display">{selectedEvent.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
                    className="text-slate-400 hover:text-slate-705 dark:hover:text-white text-xs font-bold bg-slate-50 dark:bg-zinc-800 p-1.5 rounded-lg cursor-pointer animate-in fade-in"
                  >
                    Close
                  </button>
                </div>

                {bookingError && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-xl text-xs flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{bookingError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="name-event" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Full Participant Name</label>
                  <input
                    id="name-event"
                    name="name"
                    required
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email-event" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Email Profile</label>
                  <input
                    id="email-event"
                    name="email"
                    required
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@domain.com"
                    className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="phone-event" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Mobile Phone</label>
                    <input
                      id="phone-event"
                      name="phone"
                      required
                      type="text"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Ex. +91 91..."
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="tickets-event" className="text-[10px] font-bold text-slate-555 dark:text-zinc-305 uppercase block font-mono">Tickets Count</label>
                    <input
                      id="tickets-event"
                      name="tickets"
                      required
                      type="number"
                      min={1}
                      max={10}
                      value={formData.tickets}
                      onChange={handleInputChange}
                      className="w-full text-xs rounded-xl border border-slate-200 dark:border-zinc-800 dark:bg-zinc-950 px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-555 focus:border-emerald-555"
                    />
                  </div>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-xl border border-slate-200 dark:border-zinc-850 text-[10px] leading-relaxed text-slate-500 font-medium">
                  • **Admission Cost**: Completely Free (NayePankh Campaign Support). Consider allocating an arbitrary donation inside our main calculation window to help logistics.
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 active:scale-95 text-white font-bold rounded-full text-xs shadow-md transition-all cursor-pointer font-display"
                  id="confirm-event-booking"
                >
                  {bookingLoading ? 'Securing spots...' : 'Request Entry Ticketing Pass'}
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
