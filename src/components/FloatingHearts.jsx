import React, { useEffect, useRef } from 'react';

export default function FloatingHearts() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    const maxParticles = 30; // Clean, non-cluttered particle count

    // Resize canvas to full viewport
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    // Helper to draw a heart shape
    const drawHeart = (context, x, y, size) => {
      context.beginPath();
      // Draw bezier heart
      const topCurveHeight = size * 0.3;
      context.moveTo(x, y + topCurveHeight);
      
      // Left side
      context.bezierCurveTo(
        x - size / 2, y - size / 6,
        x - size, y + topCurveHeight,
        x, y + size
      );
      
      // Right side
      context.bezierCurveTo(
        x + size, y + topCurveHeight,
        x + size / 2, y - size / 6,
        x, y + topCurveHeight
      );
      
      context.closePath();
      context.fill();
    };

    // Heart class
    class HeartParticle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.size = Math.random() * 16 + 8; // Size between 8px and 24px
        this.x = Math.random() * canvas.width;
        // Start below the screen, or at random height if initializing
        this.y = init ? Math.random() * canvas.height : canvas.height + this.size;
        this.speedY = Math.random() * 0.8 + 0.4; // Drift speed upwards
        this.swaySpeed = Math.random() * 0.02 + 0.01;
        this.swayAngle = Math.random() * Math.PI * 2;
        this.swayRange = Math.random() * 1.5 + 0.5; // Width of sway
        
        // Soft romantic colors (varying pinks, lavender, soft reds)
        const colors = [
          'rgba(255, 71, 126, opacity)',  // Hot Pink
          'rgba(255, 133, 161, opacity)', // Soft Pink
          'rgba(255, 194, 209, opacity)', // Pastel Blushing Pink
          'rgba(230, 57, 70, opacity)',   // Soft Red
          'rgba(203, 178, 254, opacity)'  // Lavender Sparkle
        ];
        this.colorTemplate = colors[Math.floor(Math.random() * colors.length)];
        this.maxOpacity = Math.random() * 0.35 + 0.15; // Semi-transparent overlay
        this.opacity = 0; // Starts transparent and fades in
        this.fadeInSpeed = 0.02;
      }

      update() {
        this.y -= this.speedY;
        this.swayAngle += this.swaySpeed;
        this.x += Math.sin(this.swayAngle) * this.swayRange * 0.5;

        // Fade in when starting, fade out near the top
        if (this.y > canvas.height - 100) {
          if (this.opacity < this.maxOpacity) {
            this.opacity += this.fadeInSpeed;
          }
        } else if (this.y < 120) {
          // Fade out near the top
          this.opacity -= 0.01;
        }

        // Reset particle if it drifts off the top or left/right
        if (this.y < -this.size || this.opacity <= 0 && this.y < canvas.height - 100) {
          this.reset(false);
        }
      }

      draw() {
        ctx.fillStyle = this.colorTemplate.replace('opacity', Math.max(0, this.opacity).toString());
        drawHeart(ctx, this.x, this.y, this.size);
      }
    }

    // Initialize particle pool
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new HeartParticle());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Clean up events
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="background-canvas" />;
}
