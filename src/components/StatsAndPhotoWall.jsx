import React from 'react';

const PhotoWall = () => {
  const photos = [
    'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&q=80',
    'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80',
    'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=400&q=80',
    'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80',
    'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&q=80',
    'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&q=80',
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&q=80',
    'https://images.unsplash.com/photo-1598387181032-a3103a2db5b3?w=400&q=80'
  ];

  return (
    <div style={{ position: 'relative', width: '100%', background: 'linear-gradient(to bottom, #000000, rgba(88, 28, 135, 0.1), #000000)', padding: '80px 16px' }}>
      {/* Photo Wall Section */}
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '48px', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>
            <span style={{ background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Moments</span> That Matter
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '18px' }}>Captured vibes from our legendary nights</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {photos.map((photo, index) => (
            <div
              key={index}
              style={{ position: 'relative', overflow: 'hidden', borderRadius: '12px', aspectRatio: '1', cursor: 'pointer' }}
              className="photo-item"
            >
              <img
                src={photo}
                alt={`Party moment ${index + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s' }}
                className="photo-image"
              />

              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', opacity: 0, transition: 'opacity 0.3s' }} className="photo-overlay" />

              <div style={{ position: 'absolute', inset: 0, border: '2px solid transparent', borderRadius: '12px', transition: 'border-color 0.3s' }} className="photo-border" />

              <div style={{ position: 'absolute', top: '16px', right: '16px', width: '40px', height: '40px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'all 0.3s', transform: 'translateY(8px)' }} className="photo-heart">
                <span style={{ color: '#ec4899', fontSize: '20px' }}>❤️</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <button style={{ padding: '16px 32px', borderRadius: '9999px', background: 'linear-gradient(to right, #d946ef, #06b6d4)', color: 'white', fontWeight: '600', border: 'none', cursor: 'pointer', fontSize: '16px', transition: 'all 0.3s' }}>
            View All Moments
          </button>
        </div>
      </div>

      <div style={{ position: 'absolute', top: '80px', left: '40px', width: '80px', height: '80px', background: 'linear-gradient(to right, #a855f7, #ec4899)', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.2, animation: 'pulse 2s infinite' }} />
      <div style={{ position: 'absolute', bottom: '80px', right: '40px', width: '128px', height: '128px', background: 'linear-gradient(to right, #06b6d4, #3b82f6)', borderRadius: '50%', filter: 'blur(60px)', opacity: 0.2, animation: 'pulse 2s infinite', animationDelay: '1s' }} />

      <style>{`
        .photo-item:hover .photo-image {
          transform: scale(1.1);
        }
        .photo-item:hover .photo-overlay {
          opacity: 1;
        }
        .photo-item:hover .photo-border {
          border-color: #d946ef;
        }
        .photo-item:hover .photo-heart {
          opacity: 1;
          transform: translateY(0);
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

export default PhotoWall;