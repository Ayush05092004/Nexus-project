import React, { useState, useEffect } from 'react';
import BookingForm from './BookingForm';


// Fixed and cleaned up 3D Event Carousel component
// What I fixed / improved:
// - Correct circular index math and normalized offsets so positioning works reliably
// - Clicking a card now centers it; "View Details" opens the modal (preventing propagation)
// - Fixed the malformed anchor tag in the modal (Get Directions)
// - Safer styles (min/max values for scale/opacity) so cards never disappear unexpectedly
// - Added accessible button types and aria-labels

const EventCarousel3D = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const events = [
    {
      id: 1,
      title: 'Neon Nights',
      date: 'Dec 15, 2025',
      time: '9:00 PM - 3:00 AM',
      venue: 'Skybar Bangalore',
      address: '45 MG Road, Bangalore, Karnataka 560001',
      mapLink: 'https://maps.google.com/?q=Skybar+Bangalore',
      genre: 'EDM / House',
      ageEntry: '21+',
      price: '₹1,500',
      description: 'Get ready for an electrifying night of EDM and House music with top DJs spinning the latest tracks.',
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80',
      gradient: 'linear-gradient(to right, #9333ea, #db2777)'
    },
    {
      id: 2,
      title: 'Bass Revolution',
      date: 'Dec 22, 2025',
      time: '10:00 PM - 4:00 AM',
      venue: 'Club Infinity',
      address: '12 Indiranagar, Bangalore, Karnataka 560038',
      mapLink: 'https://maps.google.com/?q=Club+Infinity+Bangalore',
      genre: 'Dubstep / Bass',
      ageEntry: '18+',
      price: '₹1,200',
      description: 'Experience the heaviest bass drops and dubstep beats that will shake the ground beneath you.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80',
      gradient: 'linear-gradient(to right, #0891b2, #2563eb)'
    },
    {
      id: 3,
      title: 'Retro Vibes',
      date: 'Dec 29, 2025',
      time: '8:00 PM - 2:00 AM',
      venue: 'The Vault',
      address: '23 Koramangala, Bangalore, Karnataka 560034',
      mapLink: 'https://maps.google.com/?q=The+Vault+Bangalore',
      genre: 'Disco / Funk',
      ageEntry: '21+',
      price: '₹1,000',
      description: 'Step back in time with classic disco and funk hits that will keep you grooving all night long.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80',
      gradient: 'linear-gradient(to right, #ea580c, #dc2626)'
    },
    {
      id: 4,
      title: 'Underground',
      date: 'Dec 21, 2025',
      time: '11:00 PM - 5:00 AM',
      venue: 'Basement Club',
      address: '78 Whitefield, Bangalore, Karnataka 560066',
      mapLink: 'https://maps.google.com/?q=Basement+Club+Bangalore',
      genre: 'Techno / Deep',
      ageEntry: '21+',
      price: '₹1,800',
      description: 'Dive deep into the underground techno scene with hypnotic beats and immersive soundscapes.',
      image: 'https://images.unsplash.com/photo-1571266028243-d220c6c8afb5?w=1200&q=80',
      gradient: 'linear-gradient(to right, #059669, #0d9488)'
    },
    {
      id: 5,
      title: 'Sunset Session',
      date: 'Dec 13, 2025',
      time: '6:00 PM - 12:00 AM',
      venue: 'Rooftop Lounge',
      address: '56 UB City, Bangalore, Karnataka 560001',
      mapLink: 'https://maps.google.com/?q=Rooftop+Lounge+Bangalore',
      genre: 'Chill / Tropical',
      ageEntry: '18+',
      price: '₹800',
      description: 'Relax and unwind with tropical house vibes as the sun sets over the city skyline.',
      image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=1200&q=80',
      gradient: 'linear-gradient(to right, #ca8a04, #ea580c)'
    }
  ];

  // Keep currentIndex within bounds if events array changes
  useEffect(() => {
    if (currentIndex >= events.length) setCurrentIndex(0);
  }, [events.length, currentIndex]);

  const normalizeDiff = (index) => {
    const half = Math.floor(events.length / 2);
    let diff = index - currentIndex;
    if (diff > half) diff -= events.length;
    if (diff < -half) diff += events.length;
    return diff;
  };

  const getCardStyle = (diff) => {
    const abs = Math.abs(diff);
    // hide cards that are too far away
    if (abs > 3) return { display: 'none' };

    const isCenter = diff === 0;
    const translateX = diff * 320; // spacing between cards
    const rotateY = diff * -18; // rotate direction
    const translateZ = isCenter ? 140 : -abs * 80; // bring center forward

    const scale = isCenter ? 1 : Math.max(0.6, 1 - 0.12 * abs);
    const opacity = isCenter ? 1 : Math.max(0.28, 1 - 0.45 * abs);

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) scale(${scale}) rotateY(${rotateY}deg)`,
      opacity,
      zIndex: 100 - abs,
      transition: 'transform 0.6s cubic-bezier(0.2,0.8,0.2,1), opacity 0.4s',
      willChange: 'transform, opacity'
    };
  };

  const nextSlide = () => setCurrentIndex((c) => (c + 1) % events.length);
  const prevSlide = () => setCurrentIndex((c) => (c - 1 + events.length) % events.length);

  return (
    <>
      <div style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom, #000000, rgba(88,28,135,0.12), #000000)',
        overflow: 'hidden',
        padding: '80px 20px'
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(168,85,247,0.06), transparent 50%)' }} />

        <div style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: 10, width: '100%' }}>
          <h2 style={{ fontSize: '48px', fontWeight: '800', color: 'white', marginBottom: '16px', letterSpacing: '-0.02em' }}>
            Upcoming <span style={{ background: 'linear-gradient(to right, #d946ef, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Events</span>
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '18px' }}>Swipe through our electrifying lineup</p>
        </div>

        <div style={{ position: 'relative', width: '100%', height: '640px', display: 'flex', alignItems: 'center', justifyContent: 'center', perspective: '2200px' }}>
          <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {events.map((event, index) => {
              const diff = normalizeDiff(index);

              return (
                <div
                  key={event.id}
                  onClick={() => setCurrentIndex(index)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter') setCurrentIndex(index); }}
                  style={{
                    position: 'absolute',
                    width: '400px',
                    height: '500px',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
                    ...getCardStyle(diff)
                  }}
                >
                  <div className="event-card-group" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <img
                      src={event.image}
                      alt={event.title}
                      className="event-card-image"
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s' }}
                    />

                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.25), transparent 40%, rgba(0,0,0,0.75))', zIndex: 10 }} />

                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', zIndex: 20 }}>
                      <div style={{ backdropFilter: 'blur(12px)', background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
                        <h3 style={{ fontSize: '26px', fontWeight: '700', color: 'white', marginBottom: '10px' }}>{event.title}</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', color: '#e5e7eb' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px' }}>📅 {event.date}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px' }}>📍 {event.venue}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ fontSize: '13px' }}>🎵 {event.genre}</span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setSelectedEvent(event); }}
                            aria-label={`View details for ${event.title}`}
                            style={{
                              flex: 1,
                              padding: '10px 12px',
                              borderRadius: '8px',
                              background: event.gradient,
                              color: 'white',
                              fontWeight: 700,
                              border: 'none',
                              cursor: 'pointer'
                            }}
                          >
                            View Details
                          </button>

                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); /* open map in new tab */ window.open(event.mapLink, '_blank', 'noopener'); }}
                            aria-label={`Open map for ${event.title}`}
                            style={{
                              padding: '10px 12px',
                              borderRadius: '8px',
                              background: 'rgba(255,255,255,0.06)',
                              color: '#e5e7eb',
                              border: '1px solid rgba(255,255,255,0.06)',
                              cursor: 'pointer'
                            }}
                          >
                            📍 Map
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous"
            style={{ position: 'absolute', left: '28px', zIndex: 300, width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', fontSize: '26px' }}
          >
            ‹
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next"
            style={{ position: 'absolute', right: '28px', zIndex: 300, width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', fontSize: '26px' }}
          >
            ›
          </button>
        </div>

        <div style={{ position: 'absolute', bottom: '36px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 500 }}>
          {events.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: idx === currentIndex ? '34px' : '10px',
                height: '10px',
                borderRadius: '9999px',
                background: idx === currentIndex ? 'linear-gradient(to right, #d946ef, #06b6d4)' : 'rgba(255,255,255,0.18)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.25s'
              }}
            />
          ))}
        </div>

        <style>{`
          .event-card-group:hover .event-card-image { transform: scale(1.08); }
        `}</style>
      </div>

      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}
          onClick={() => setSelectedEvent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'linear-gradient(135deg, #1a0033 0%, #0a0015 100%)', borderRadius: '18px', maxWidth: '720px', width: '100%', maxHeight: '90vh', overflow: 'auto', position: 'relative', border: '1px solid rgba(168,85,247,0.25)' }}
          >
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close details"
              style={{ position: 'absolute', top: '18px', right: '18px', width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: 'none', color: 'white', fontSize: '22px', cursor: 'pointer', zIndex: 10 }}
            >
              ×
            </button>

            <div style={{ position: 'relative', height: '280px', overflow: 'hidden', borderRadius: '18px 18px 0 0' }}>
              <img src={selectedEvent.image} alt={selectedEvent.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.7))' }} />
              <h2 style={{ position: 'absolute', bottom: '22px', left: '28px', fontSize: '32px', fontWeight: '800', color: 'white', margin: 0 }}>{selectedEvent.title}</h2>
            </div>

            <div style={{ padding: '28px' }}>
              <p style={{ color: '#d1d5db', fontSize: '16px', marginBottom: '20px', lineHeight: 1.6 }}>{selectedEvent.description}</p>

              <div style={{ display: 'grid', gap: '14px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(168,85,247,0.12)' }}>
                  <span style={{ fontSize: '24px' }}>📅</span>
                  <div>
                    <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0 }}>Date & Time</p>
                    <p style={{ color: 'white', fontSize: '16px', fontWeight: 700, margin: 0 }}>{selectedEvent.date}</p>
                    <p style={{ color: '#d1d5db', fontSize: '14px', margin: 0 }}>{selectedEvent.time}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(168,85,247,0.12)' }}>
                  <span style={{ fontSize: '24px' }}>📍</span>
                  <div>
                    <p style={{ color: '#9ca3af', fontSize: '12px', margin: 0 }}>Venue</p>
                    <p style={{ color: 'white', fontSize: '16px', fontWeight: 700, margin: 0 }}>{selectedEvent.venue}</p>
                    <p style={{ color: '#d1d5db', fontSize: '14px', margin: 0 }}>{selectedEvent.address}</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(168,85,247,0.12)' }}>
                    <p style={{ color: '#9ca3af', fontSize: '12px', margin: '0 0 6px 0' }}>Age Entry</p>
                    <p style={{ color: 'white', fontSize: '18px', fontWeight: 700, margin: 0 }}>{selectedEvent.ageEntry}</p>
                  </div>
                  <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(168,85,247,0.12)' }}>
                    <p style={{ color: '#9ca3af', fontSize: '12px', margin: '0 0 6px 0' }}>Entry Price</p>
                    <p style={{ color: 'white', fontSize: '18px', fontWeight: 700, margin: 0 }}>{selectedEvent.price}</p>
                  </div>
                </div>

                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(168,85,247,0.12)' }}>
                  <p style={{ color: '#9ca3af', fontSize: '12px', margin: '0 0 6px 0' }}>Music Genre</p>
                  <p style={{ color: 'white', fontSize: '16px', fontWeight: 700, margin: 0 }}>🎵 {selectedEvent.genre}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <a
                  href={selectedEvent.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ padding: '14px', borderRadius: '10px', background: 'rgba(6,182,212,0.08)', border: '1px solid #06b6d4', color: '#06b6d4', fontWeight: 700, textAlign: 'center', cursor: 'pointer', textDecoration: 'none', display: 'block' }}
                >
                  🗺️ Get Directions
                </a>

                <button
                  type="button"
                  onClick={() => setShowBookingForm(true)}
                  style={{ padding: '14px', borderRadius: '10px', background: selectedEvent.gradient, color: 'white', fontWeight: 700, border: 'none', cursor: 'pointer' }}
                >
                  Book Tickets
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showBookingForm && selectedEvent && (
        <BookingForm 
          event={selectedEvent} 
          onClose={() => setShowBookingForm(false)} 
        />
      )}
    </>
  );
};

export default EventCarousel3D;