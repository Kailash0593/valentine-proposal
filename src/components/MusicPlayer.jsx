import React, { useEffect, useRef, useState } from 'react';

export default function MusicPlayer({ triggerPlay, forceMute }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const nextNoteTimeRef = useRef(0);
  const stepRef = useRef(0);
  const timerIdRef = useRef(null);

  // Romantic arpeggio notes (Frequencies in Hz)
  // Progression: Fmaj7 -> G6 -> Cmaj7 -> Am7 (Beautiful sweet anime melody)
  const notes = [
    // Chord 1: Fmaj7 (F3, C4, E4, A4)
    { bass: 174.61, melody: 261.63 }, // F3, C4
    { bass: null,   melody: 329.63 }, // E4
    { bass: null,   melody: 440.00 }, // A4
    { bass: null,   melody: 523.25 }, // C5
    // Chord 2: G6 (G3, D4, G4, B4)
    { bass: 196.00, melody: 293.66 }, // G3, D4
    { bass: null,   melody: 392.00 }, // G4
    { bass: null,   melody: 493.88 }, // B4
    { bass: null,   melody: 587.33 }, // D5
    // Chord 3: Cmaj7 (C3, G3, C4, E4, B4)
    { bass: 130.81, melody: 196.00 }, // C3, G3
    { bass: null,   melody: 261.63 }, // C4
    { bass: null,   melody: 329.63 }, // E4
    { bass: null,   melody: 493.88 }, // B4
    // Chord 4: Am7 (A3, E4, A4, C5)
    { bass: 220.00, melody: 329.63 }, // A3, E4
    { bass: null,   melody: 440.00 }, // A4
    { bass: null,   melody: 523.25 }, // C5
    { bass: null,   melody: 659.25 }  // E5
  ];

  // Initialize Web Audio Context
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
  };

  // Play a single soft music-box note
  const playTone = (freq, time, duration = 1.2, isBass = false) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    // Create Nodes
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Secondary oscillator to add a sweet, glistening toy-piano chime ring
    const oscChime = ctx.createOscillator();
    const gainChime = ctx.createGain();

    // Base instrument setup
    // Triangle wave gives a soft, warm flute/woodwind-like quality
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    // Chime setup (one octave higher, sine wave for clean chime ring)
    oscChime.type = 'sine';
    oscChime.frequency.setValueAtTime(freq * 2, time);

    // Gain Envelopes (soft attack, long romantic music box decay)
    const attack = 0.04;
    const decay = duration - attack;

    // Base Gain envelope
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(isBass ? 0.22 : 0.12, time + attack);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + duration);

    // Chime Gain envelope (much quieter, fast decay for the "pluck" impact)
    gainChime.gain.setValueAtTime(0, time);
    gainChime.gain.linearRampToValueAtTime(isBass ? 0.04 : 0.06, time + attack);
    gainChime.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

    // Connections
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    if (!isBass) {
      oscChime.connect(gainChime);
      gainChime.connect(ctx.destination);
    }

    // Playback
    osc.start(time);
    osc.stop(time + duration);

    if (!isBass) {
      oscChime.start(time);
      oscChime.stop(time + 0.4);
    }
  };

  // Scheduler: Schedules notes slightly ahead of real-time to avoid stutters
  const scheduler = () => {
    const ctx = audioCtxRef.current;
    const scheduleAheadTime = 0.1; // How far ahead to schedule audio (seconds)
    const lookahead = 25.0; // How frequently to call scheduler (ms)

    while (nextNoteTimeRef.current < ctx.currentTime + scheduleAheadTime) {
      scheduleNote(stepRef.current, nextNoteTimeRef.current);
      advanceNote();
    }

    timerIdRef.current = setTimeout(scheduler, lookahead);
  };

  const scheduleNote = (step, time) => {
    const note = notes[step];
    
    // Play melody note
    if (note.melody) {
      playTone(note.melody, time, 1.4, false);
    }

    // Play bass note
    if (note.bass) {
      playTone(note.bass, time, 2.2, true);
    }
  };

  const advanceNote = () => {
    const tempo = 124; // Beats per minute
    const secondsPerBeat = 60.0 / tempo;
    // Each step is an eighth note (half of a beat)
    const stepDuration = secondsPerBeat * 0.5;

    nextNoteTimeRef.current += stepDuration;
    stepRef.current = (stepRef.current + 1) % notes.length; // Loop 0-15
  };

  const startSequence = async () => {
    initAudio();
    const ctx = audioCtxRef.current;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    if (!isPlaying) {
      nextNoteTimeRef.current = ctx.currentTime + 0.05;
      stepRef.current = 0;
      setIsPlaying(true);
      scheduler();
    }
  };

  const stopSequence = () => {
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current);
    }
    setIsPlaying(false);
  };

  // Handles state triggers from parents (e.g. clicking YES or NO triggers melody play)
  useEffect(() => {
    if (triggerPlay && !isPlaying && !forceMute) {
      startSequence();
    }
  }, [triggerPlay]);

  // Handle global force mute transitions
  useEffect(() => {
    if (forceMute && isPlaying) {
      stopSequence();
    }
  }, [forceMute]);

  // Toggle state
  const handleToggle = () => {
    if (isPlaying) {
      stopSequence();
    } else {
      startSequence();
    }
  };

  // Clean up
  useEffect(() => {
    return () => {
      if (timerIdRef.current) {
        clearTimeout(timerIdRef.current);
      }
    };
  }, []);

  return (
    <button 
      onClick={handleToggle}
      className="music-toggle-btn"
      aria-label="Toggle Background Music"
      title={isPlaying ? "Mute music" : "Play romantic melody"}
    >
      {isPlaying ? '🎵' : '🔇'}
    </button>
  );
}
