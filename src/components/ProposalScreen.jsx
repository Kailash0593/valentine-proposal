import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import CuteIllustration from './CuteIllustration';

export default function ProposalScreen({ onAccept, onInteraction }) {
  const [noClicks, setNoClicks] = useState(0);
  const yesButtonRef = useRef(null);
  const [illustrationState, setIllustrationState] = useState('ask');
  const [fleePosition, setFleePosition] = useState(null);
  const [isFleeMode, setIsFleeMode] = useState(false);
  const [subtitleText, setSubtitleText] = useState("This is a special question just for you... 💕");

  const persuasiveMessages = [
    "No 😢",
    "Are you sure? 🥺",
    "Think again ❤️",
    "Pleaseeee 😭",
    "You’re breaking my heart 💔",
    "I’ll buy you chocolates 🍫",
    "Pretty please? 🥹",
    "You are too cute to say no ❤️",
    "What if I promise cuddles? 🧸",
    "Don't do this to me... 🥺",
    "I will be super sad 😢",
    "Okay, last chance! 🥺"
  ];

  const screenMessages = [
    "This is a special question just for you... 💕",
    "Wait, are you really sure? 🥺",
    "Come on, think about it! ❤️",
    "Pllleeeeaaassseee! 😭",
    "My heart is literally cracking... 💔",
    "What if I buy you all the chocolates in the world? 🍫✨",
    "Pretty pretty please? 🥹",
    "You are way too adorable to say no! 💕",
    "I promise unlimited cuddles and hugs! 🧸",
    "You're making a huge mistake, look at my eyes... 🥺",
    "If you say no again, I might cry real tears! 😭💧",
    "Okay, this is officially your last warning! 😤",
  ];

  // Button sizes and animation states
  const yesScale = 1 + noClicks * 0.08;
  const noScale = Math.max(0.40, 1 - noClicks * 0.05);
  const isGlowing = noClicks >= 8;
  const isPulsing = noClicks >= 4;

  // Play a cute cartoony sad sound effect (descending minor dual sigh)
  const playSadSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const now = ctx.currentTime;
      
      // First slide (high to mid)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(440, now); // A4
      osc1.frequency.exponentialRampToValueAtTime(330, now + 0.2); // E4
      
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.18, now + 0.03);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      
      osc1.start(now);
      osc1.stop(now + 0.25);
      
      // Second slide (mid to low, minor harmony shift)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(311.13, now + 0.15); // Eb4
      osc2.frequency.exponentialRampToValueAtTime(220, now + 0.45); // A3
      
      gain2.gain.setValueAtTime(0, now + 0.15);
      gain2.gain.linearRampToValueAtTime(0.18, now + 0.18);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      
      osc2.start(now + 0.15);
      osc2.stop(now + 0.5);
    } catch (e) {
      console.warn("AudioContext failed to play sad sound:", e);
    }
  };

  // Play user's custom swoosh.mp3 sound effect from /public folder
  const playSwishSound = () => {
    try {
      const audio = new Audio('/swoosh.mp3');
      audio.volume = 0.45; // Beautiful sweet volume
      audio.play().catch(err => {
        console.warn("Audio play blocked or failed:", err);
      });
    } catch (e) {
      console.warn("Failed to play custom swoosh sound:", e);
    }
  };

  // Handle No click
  const handleNoClick = (e) => {
    e.stopPropagation();
    onInteraction(); // Sound trigger on interaction
    playSadSound();

    if (isFleeMode) {
      // triggerFlee();
      return;
    }

    const nextClicks = noClicks + 1;
    setNoClicks(nextClicks);
    setIllustrationState('cry');

    // Update screen subtitle text based on click stage
    const msgIdx = Math.min(nextClicks, screenMessages.length - 1);
    setSubtitleText(screenMessages[msgIdx]);

    // Check if fleeing mode should trigger
    if (nextClicks >= 12) {
      setIsFleeMode(true);
      triggerFlee();
    }
  };

  // Escaping algorithm: Calculates bounce-checked coordinates inside viewport
  const triggerFlee = () => {
    playSwishSound();
    const btnWidth = 140;
    const btnHeight = 45;

    // Measure Yes button bounding box to avoid overlapping it
    const yesRect = yesButtonRef.current
      ? yesButtonRef.current.getBoundingClientRect()
      : { left: 0, top: 0, right: 0, bottom: 0 };

    let randomX = 0;
    let randomY = 0;
    let attempts = 0;
    let overlaps = true;

    // 5% of viewport padding on each side for safety
    const marginX = window.innerWidth * 0.05;
    const marginY = window.innerHeight * 0.05;

    // Strictly bounds-check to keep fully inside window
    const minX = Math.max(12, marginX);
    const maxX = Math.max(minX + 30, window.innerWidth - btnWidth - marginX);
    const minY = Math.max(12, marginY);
    const maxY = Math.max(minY + 30, window.innerHeight - btnHeight - marginY);

    while (overlaps && attempts < 100) {
      randomX = Math.random() * (maxX - minX) + minX;
      randomY = Math.random() * (maxY - minY) + minY;

      // Estimated bounding rect of the No button (with some safety buffer padding)
      const noRect = {
        left: randomX - 25,
        top: randomY - 25,
        right: randomX + btnWidth + 25,
        bottom: randomY + btnHeight + 25
      };

      // Check intersection with Yes button
      const isOverlapping = !(
        noRect.right < yesRect.left ||
        noRect.left > yesRect.right ||
        noRect.bottom < yesRect.top ||
        noRect.top > yesRect.bottom
      );

      overlaps = isOverlapping;
      attempts++;
    }

    setFleePosition({
      top: `${randomY}px`,
      left: `${randomX}px`
    });
  };

  // Trigger escape on hover
  const handleNoHover = () => {
    if (isFleeMode) {
      triggerFlee();
    }
  };

  // Get active text for the No button
  const getNoButtonText = () => {
    if (isFleeMode) {
      return "Nope! 🏃‍♂️💨";
    }
    const idx = Math.min(noClicks, persuasiveMessages.length - 1);
    return persuasiveMessages[idx];
  };

  // Renders the escaping No button using React Portal when in flee mode
  // to bypass parent card layout clipping and transformed context bounds
  const renderNoButton = () => {
    const noBtn = (
      <button
        onClick={handleNoClick}
        onMouseEnter={handleNoHover}
        onTouchStart={handleNoClick}
        className={`btn btn-no ${isFleeMode ? 'btn-no-flee' : ''}`}
        style={
          isFleeMode && fleePosition
            ? {
              ...fleePosition,
              transform: `scale(${noScale})`
            }
            : {
              transform: `scale(${noScale})`
            }
        }
      >
        {getNoButtonText()}
      </button>
    );

    if (isFleeMode) {
      return createPortal(noBtn, document.body);
    }
    return noBtn;
  };

  return (
    <div className="app-container">
      {/* Adorable Animated SVG Character */}
      <div className="illustration-wrapper">
        <CuteIllustration state={illustrationState} />
      </div>

      {/* Romantic Headline */}
      <h1 className="proposal-title">Will you be my Valentine? 🥺❤️✨</h1>
      <p className="proposal-subtitle">{subtitleText}</p>

      {/* Interactive Actions Grid */}
      <div className="buttons-container" style={{ '--yes-scale': yesScale }}>
        {/* YES BUTTON (Grows, Glows, and Beats) */}
        <button
          ref={yesButtonRef}
          onClick={() => {
            onInteraction();
            onAccept();
          }}
          className={`btn btn-yes ${isPulsing ? 'heartbeat-active' : ''} ${isGlowing ? 'btn-yes-glow' : ''}`}
          style={{
            transform: `scale(${yesScale})`,
            zIndex: 10
          }}
        >
          <span>Yes</span><span>❤️</span>
        </button>

        {/* NO BUTTON (Rendered via portal when fleeing to bypass CSS bounds) */}
        {renderNoButton()}
      </div>
    </div>
  );
}
