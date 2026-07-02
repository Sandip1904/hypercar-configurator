import { useEffect, useRef } from 'react';
import useConfiguratorStore from '../Store/useConfiguratorStore.jsx';

function useAudioManager() {
  const engineRunning = useConfiguratorStore((state) => state.engineRunning);
  const rpm = useConfiguratorStore((state) => state.rpm);
  const mute = useConfiguratorStore((state) => state.mute);
  const volume = useConfiguratorStore((state) => state.volume);
  const doors = useConfiguratorStore((state) => state.doors);
  const hoodOpen = useConfiguratorStore((state) => state.hoodOpen);
  const trunkOpen = useConfiguratorStore((state) => state.trunkOpen);
  const activePanel = useConfiguratorStore((state) => state.activePanel);
  const audioRef = useRef(null);
  const previousState = useRef({ doors, hoodOpen, trunkOpen, activePanel });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (!audioRef.current) {
      const context = new window.AudioContext();
      const master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);

      const oscillator = context.createOscillator();
      oscillator.type = 'sawtooth';
      oscillator.frequency.value = 32;
      const filter = context.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      const lfo = context.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 7;
      const lfoGain = context.createGain();
      lfoGain.gain.value = 6;
      lfo.connect(lfoGain);
      lfoGain.connect(oscillator.frequency);
      oscillator.connect(filter);
      filter.connect(master);
      oscillator.start();
      lfo.start();
      audioRef.current = { context, master, oscillator, filter, lfo, lfoGain };
    }

    return () => {
      if (audioRef.current) {
        const { oscillator, lfo, context } = audioRef.current;
        oscillator.stop();
        lfo.stop();
        context.close();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    const { context, master, oscillator, filter } = audioRef.current;
    if (context.state === 'suspended') {
      context.resume().catch(() => {});
    }
    master.gain.cancelScheduledValues(context.currentTime);
    oscillator.frequency.setTargetAtTime(24 + rpm / 90, context.currentTime, 0.18);
    filter.frequency.setTargetAtTime(engineRunning ? 340 + rpm / 3.2 : 220, context.currentTime, 0.25);
    master.gain.setTargetAtTime(engineRunning && !mute ? volume * 0.12 : 0, context.currentTime, 0.25);
  }, [engineRunning, rpm, mute, volume]);

  useEffect(() => {
    if (!audioRef.current || mute) {
      previousState.current = { doors, hoodOpen, trunkOpen, activePanel };
      return;
    }

    const { context } = audioRef.current;
    const playTick = (frequency = 880, decay = 0.08, amp = 0.04) => {
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = 'triangle';
      osc.frequency.value = frequency;
      gain.gain.value = amp;
      osc.connect(gain);
      gain.connect(context.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + decay);
      osc.stop(context.currentTime + decay);
    };

    const previous = previousState.current;
    if (previous.doors.driver !== doors.driver || previous.doors.passenger !== doors.passenger) {
      playTick(doors.driver || doors.passenger ? 320 : 230, 0.16, 0.03);
    }
    if (previous.hoodOpen !== hoodOpen || previous.trunkOpen !== trunkOpen) {
      playTick(hoodOpen || trunkOpen ? 420 : 260, 0.14, 0.028);
    }
    if (previous.activePanel !== activePanel) {
      playTick(980, 0.06, 0.018);
    }
    previousState.current = { doors, hoodOpen, trunkOpen, activePanel };
  }, [doors, hoodOpen, trunkOpen, activePanel, mute]);
}

export default useAudioManager;
