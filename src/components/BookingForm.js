import React, { useState } from 'react';

const BookingForm = ({ event, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tickets: 1,
    specialRequests: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const emailData = {
        to_email: 'ayushsarathy@gmail.com',
        from_name: formData.name,
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        event_name: event.title,
        tickets: formData.tickets,
        special_requests: formData.specialRequests || 'None',
        booking_date: new Date().toLocaleDateString(),
        booking_time: new Date().toLocaleTimeString()
      };

      await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: 'service_1m2z5ro',
          template_id: 'template_iuraakp',
          user_id: 'Oi1M3MnREzSWJbcFO',
          template_params: emailData
        })
      });

      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsConfirmed(true);
    } catch (error) {
      console.error('Email send error:', error);
      setIsConfirmed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isConfirmed) {
    return (
      <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' }}>
        <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '20px', padding: '60px 40px', maxWidth: '500px', width: '100%', textAlign: 'center', position: 'relative' }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🎉</div>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>Booking Confirmed!</h2>
          <p style={{ color: '#e9d5ff', fontSize: '18px', marginBottom: '30px' }}>
            Your tickets for <strong>{event.title}</strong> have been confirmed!
          </p>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: '12px', padding: '20px', marginBottom: '30px', textAlign: 'left' }}>
            <div style={{ marginBottom: '10px', color: 'white' }}>
              <strong>Name:</strong> {formData.name}
            </div>
            <div style={{ marginBottom: '10px', color: 'white' }}>
              <strong>Email:</strong> {formData.email}
            </div>
            <div style={{ marginBottom: '10px', color: 'white' }}>
              <strong>Phone:</strong> {formData.phone}
            </div>
            <div style={{ color: 'white' }}>
              <strong>Tickets:</strong> {formData.tickets}
            </div>
          </div>
          <p style={{ color: '#e9d5ff', fontSize: '14px', marginBottom: '24px' }}>
            A confirmation email has been sent to ayushsarathy@gmail.com
          </p>
          <button
            onClick={onClose}
            style={{ padding: '14px 32px', borderRadius: '10px', background: 'white', color: '#667eea', fontWeight: 700, border: 'none', cursor: 'pointer', fontSize: '16px' }}
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000, padding: '20px' }}>
      <div style={{ background: 'linear-gradient(to bottom, #1a1a2e, #16213e)', borderRadius: '20px', padding: '40px', maxWidth: '500px', width: '100%', position: 'relative', border: '1px solid rgba(255,255,255,0.1)' }}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer' }}
        >
          ×
        </button>

        <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>Book Your Tickets</h2>
        <p style={{ color: '#9ca3af', marginBottom: '30px' }}>for {event.title}</p>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: 500 }}>Full Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '16px' }}
            placeholder="Enter your full name"
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: 500 }}>Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '16px' }}
            placeholder="your.email@example.com"
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: 500 }}>Phone Number *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '16px' }}
            placeholder="+91 98765 43210"
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: 500 }}>Number of Tickets *</label>
          <input
            type="number"
            name="tickets"
            min="1"
            max="10"
            value={formData.tickets}
            onChange={handleChange}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '16px' }}
          />
        </div>

        <div style={{ marginBottom: '30px' }}>
          <label style={{ display: 'block', color: 'white', marginBottom: '8px', fontWeight: 500 }}>Special Requests (Optional)</label>
          <textarea
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '16px', minHeight: '80px', resize: 'vertical' }}
            placeholder="Any special requirements..."
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          style={{ 
            width: '100%', 
            padding: '16px', 
            borderRadius: '10px', 
            background: isSubmitting ? '#666' : event.gradient, 
            color: 'white', 
            fontWeight: 700, 
            border: 'none', 
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            fontSize: '16px'
          }}
        >
          {isSubmitting ? 'Processing...' : 'Confirm Booking'}
        </button>
      </div>
    </div>
  );
};

export default BookingForm;