import React, { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';
import ProposalScreen from './components/ProposalScreen';
import CelebrationScreen from './components/CelebrationScreen';

export default function App() {
  const [screen, setScreen] = useState('proposal'); // 'proposal' | 'celebration'
  const [shouldPlayMusic, setShouldPlayMusic] = useState(false);
  const [curtainState, setCurtainState] = useState('closed'); // 'closed' | 'opening' | 'opened'

  // Synthesize a beautiful rising major seventh chord arpeggio for magical theater reveal chimes
  const playCurtainChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      
      // Magical rising arpeggio: C4, E4, G4, B4, C5, E5, G5, B5, C6
      const freqs = [261.63, 329.63, 392.00, 493.88, 523.25, 659.25, 783.99, 987.77, 1046.50];
      
      freqs.forEach((freq, idx) => {
        const time = now + idx * 0.075;
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, time);
        
        // Soft bell attack and warm ring decay
        gainNode.gain.setValueAtTime(0, time);
        gainNode.gain.linearRampToValueAtTime(0.12, time + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, time + 0.8);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start(time);
        osc.stop(time + 0.9);
      });
    } catch (e) {
      console.warn("AudioContext failed for curtain chime:", e);
    }
  };

  // Open curtains and activate sound systems
  const handleOpenCurtain = () => {
    if (curtainState !== 'closed') return;
    
    // Play custom swoosh sound effect in parallel
    try {
      const audio = new Audio('/swoosh.mp3');
      audio.volume = 0.55;
      audio.play().catch(err => console.warn("Swoosh audio play failed:", err));
    } catch (e) {
      console.warn(e);
    }
    
    // Play synthesized magic reveal arpeggio chimes
    playCurtainChime();
    
    setCurtainState('opening');
    
    // Seamlessly starts background music progression since this is a direct user gesture tap
    setShouldPlayMusic(true);
    
    // After 1.6s slide transition finishes, hide/unmount the curtains from DOM
    setTimeout(() => {
      setCurtainState('opened');
    }, 1600);
  };

  // Triggers when user clicks any button (Yes, No)
  const handleInteraction = () => {
    if (!shouldPlayMusic) {
      setShouldPlayMusic(true);
    }
  };

  const handleAccept = () => {
    setScreen('celebration');
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100vw', overflow: 'hidden' }}>
      
      {/* Interactive Theatrical Ribbon/Velvet Curtain surprise gate */}
      {curtainState !== 'opened' && (
        <div 
          onClick={handleOpenCurtain}
          className={`curtain-overlay ${curtainState === 'opening' ? 'opening' : ''}`}
          aria-label="Theater curtain. Tap to open your surprise!"
        >
          <div className="curtain-valance" />
          <div className="curtain-left" />
          
          <div className="curtain-prompt">
            <div className="curtain-badge">Tap to open your surprise... 🎀</div>
            <div className="curtain-rope" />
          </div>
          
          <div className="curtain-right" />
        </div>
      )}

      {/* 60fps HTML5 Canvas Floating Background Hearts */}
      <FloatingHearts />

      {/* Main Container Switching Engine */}
      {screen === 'proposal' ? (
        <ProposalScreen 
          onAccept={handleAccept} 
          onInteraction={handleInteraction} 
        />
      ) : (
        <CelebrationScreen />
      )}

      {/* Offline synthesized background piano lullaby player */}
      <MusicPlayer 
        triggerPlay={shouldPlayMusic} 
        forceMute={false} 
      />
    </div>
  );
}
