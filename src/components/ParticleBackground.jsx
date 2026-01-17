import React, { useEffect, useRef } from 'react';

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let bars = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = `hsl(${Math.random() * 60 + 280}, 100%, 70%)`;
        this.opacity = Math.random() * 0.5 + 0.3;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Audio visualizer bars
    class Bar {
      constructor(x, index) {
        this.x = x;
        this.index = index;
        this.height = 0;
        this.targetHeight = 0;
        this.width = 4;
      }

      update() {
        if (Math.random() > 0.95) {
          this.targetHeight = Math.random() * 150 + 50;
        }
        
        this.height += (this.targetHeight - this.height) * 0.1;
        this.targetHeight *= 0.95;
      }

      draw() {
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - this.height);
        gradient.addColorStop(0, '#e879f9');
        gradient.addColorStop(0.5, '#a855f7');
        gradient.addColorStop(1, '#06b6d4');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(this.x, canvas.height - this.height, this.width, this.height);
        
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#e879f9';
        ctx.fillRect(this.x, canvas.height - this.height, this.width, this.height);
        ctx.shadowBlur = 0;
      }
    }

    for (let i = 0; i < 100; i++) {
      particles.push(new Particle());
    }

    const barCount = Math.floor(canvas.width / 15);
    for (let i = 0; i < barCount; i++) {
      bars.push(new Bar(i * 15, i));
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.2 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      bars.forEach(bar => {
        bar.update();
        bar.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        background: 'linear-gradient(180deg, #000000 0%, #0a0015 50%, #1a0033 100%)',
        zIndex: 1
      }}
    />
  );
};

export default ParticleBackground;