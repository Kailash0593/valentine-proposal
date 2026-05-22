import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import CuteIllustration from './CuteIllustration';

// Custom hook for character-by-character typing animation
function useTypingEffect(text, speed = 35, delay = 0) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    let timer;
    let interval;

    timer = setTimeout(() => {
      interval = setInterval(() => {
        if (index < text.length) {
          // Slice up to current character to correctly render multibyte emojis
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [text, speed, delay]);

  return displayedText;
}

export default function CelebrationScreen() {
  // Chain typing delays for a smooth sequential reading experience
  const message1 = useTypingEffect("Thank you for becoming my Valentine 🥹❤️", 40, 800);
  const message2 = useTypingEffect("You just made me the happiest person alive ✨", 40, 3200);

  // Play a shimmering, magical Disney-style success chime arpeggio (C5 -> E5 -> G5 -> C6 -> E6 -> G6 -> C7)
  const playSuccessChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      
      const chimeFreqs = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00];
      
      chimeFreqs.forEach((freq, index) => {
        const time = now + index * 0.065; // Rapid sweet upward arpeggio
        
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        
        // Bell envelope: instant attack, crystal chime decay
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.12, time + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 1.0);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start(time);
        osc.stop(time + 1.1);
        
        // Soft high-frequency shimmer harmonic
        const harmonicOsc = ctx.createOscillator();
        const harmonicGain = ctx.createGain();
        
        harmonicOsc.type = 'sine';
        harmonicOsc.frequency.setValueAtTime(freq * 2, time);
        
        harmonicGain.gain.setValueAtTime(0, time);
        harmonicGain.gain.linearRampToValueAtTime(0.04, time + 0.01);
        harmonicGain.gain.exponentialRampToValueAtTime(0.001, time + 0.45);
        
        harmonicOsc.connect(harmonicGain);
        harmonicGain.connect(ctx.destination);
        
        harmonicOsc.start(time);
        harmonicOsc.stop(time + 0.5);
      });
    } catch (e) {
      console.warn("AudioContext failed for success chime:", e);
    }
  };

  // Synthesize a crisp cartoony party popper / cracker pop sound using filtered noise
  const playCrackerPop = (ctx) => {
    try {
      if (!ctx || ctx.state === 'suspended') return;
      const now = ctx.currentTime;
      const duration = 0.06;
      
      // 1. Paper snap crackle (High-pass filtered short noise burst)
      const bufferSize = ctx.sampleRate * duration;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1000, now);
      
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, now); // Sweet soft crackle volume
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      
      // 2. Air expansion thump (Fast downward frequency swept triangle wave)
      const thump = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thump.type = 'triangle';
      thump.frequency.setValueAtTime(220, now);
      thump.frequency.exponentialRampToValueAtTime(50, now + duration);
      
      thumpGain.gain.setValueAtTime(0.14, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      
      thump.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      
      // Playback
      noise.start(now);
      noise.stop(now + duration);
      thump.start(now);
      thump.stop(now + duration);
    } catch (e) {
      console.warn("Failed to play cracker pop:", e);
    }
  };

  useEffect(() => {
    // Start victory magic arpeggio chime immediately
    playSuccessChime();

    // persistent AudioContext for continuous popping sounds
    let popCtx;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        popCtx = new AudioCtx();
      }
    } catch (e) {
      console.warn("Failed to init cracker pop audio context", e);
    }

    // Stage 1: Massive immediate center explosion confetti + cracker pop
    confetti({
      particleCount: 150,
      spread: 85,
      origin: { y: 0.65 },
      colors: ['#ff477e', '#ff85a1', '#ffc2d1', '#ffe066', '#cbb2fe']
    });
    if (popCtx) playCrackerPop(popCtx);

    // Stage 2: Continuous double-cannon fireworks shower + cracker pops in stereo sync
    const defaults = { startVelocity: 26, spread: 360, ticks: 60, zIndex: 1000 };
    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      // Left cannon
      confetti({
        ...defaults,
        particleCount: randomInRange(12, 22),
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      if (popCtx) playCrackerPop(popCtx);

      // Right cannon (staggered by 80ms for natural auditory fireworks pacing)
      setTimeout(() => {
        confetti({
          ...defaults,
          particleCount: randomInRange(12, 22),
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
        if (popCtx) playCrackerPop(popCtx);
      }, 80);

    }, 380);

    return () => {
      clearInterval(interval);
      if (popCtx) {
        popCtx.close();
      }
    };
  }, []);

  return (
    <div className="app-container" style={{ maxWidth: '560px' }}>
      {/* hugging happy character vectors */}
      <div className="illustration-wrapper">
        <CuteIllustration state="celebrate" />
      </div>

      {/* Success Title */}
      <h1 className="success-yay">YAYYY ❤️</h1>

      {/* Sequenced success typography blocks */}
      <div style={{ minHeight: '120px', display: 'flex', flexDirection: 'column', gap: '0.8rem', justifyContent: 'center' }}>
        <p className="success-message typing-text" style={{ margin: 0, opacity: 1, animation: 'none' }}>
          {message1}
        </p>
        
        {message1.length >= 28 && (
          <p className="success-message typing-text" style={{ margin: 0, opacity: 1, animation: 'none', color: '#ff477e', fontWeight: 600 }}>
            {message2}
          </p>
        )}
      </div>
    </div>
  );
}
