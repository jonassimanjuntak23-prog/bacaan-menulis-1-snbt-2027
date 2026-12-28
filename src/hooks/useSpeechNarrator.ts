import { useCallback, useEffect, useRef, useState } from 'react';
import { pickBestVoice, type SpeechChunk } from '../utils/speech';

export type NarratorStatus = 'idle' | 'playing' | 'paused';
export type NarratorTarget = 'stimulus' | 'question' | 'explanation' | null;

export function useSpeechNarrator() {
  const [supported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [activeTarget, setActiveTarget] = useState<NarratorTarget>(null);
  const [activeLang, setActiveLang] = useState<'id-ID' | 'en-US'>('id-ID');
  const [rate, setRate] = useState<number>(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const queueRef = useRef<SpeechChunk[]>([]);
  const indexRef = useRef<number>(0);
  const runIdRef = useRef<number>(0);
  const rateRef = useRef<number>(1);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const updateVoices = () => {
      const list = synth.getVoices();
      if (list.length > 0) setVoices(list);
    };
    updateVoices();
    synth.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', updateVoices);
      synth.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    runIdRef.current += 1;
    queueRef.current = [];
    indexRef.current = 0;
    if (supported) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
    setActiveTarget(null);
  }, [supported]);

  const speakNext = useCallback(
    (runId: number) => {
      if (!supported || runId !== runIdRef.current) return;
      const chunk = queueRef.current[indexRef.current];
      if (!chunk) {
        setStatus('idle');
        setActiveTarget(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunk.text);
      utterance.lang = chunk.lang;
      utterance.rate = rateRef.current;
      utterance.pitch = 1;

      const selectedVoice = pickBestVoice(voices, chunk.lang);
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      setActiveLang(chunk.lang);

      utterance.onend = () => {
        if (runId !== runIdRef.current) return;
        indexRef.current += 1;
        speakNext(runId);
      };

      utterance.onerror = () => {
        if (runId !== runIdRef.current) return;
        indexRef.current += 1;
        speakNext(runId);
      };

      window.speechSynthesis.speak(utterance);
    },
    [supported, voices]
  );

  const play = useCallback(
    (chunks: SpeechChunk[], target: NarratorTarget) => {
      if (!supported || chunks.length === 0) return;
      // If resuming the exact paused target, resume cleanly
      if (status === 'paused' && activeTarget === target) {
        window.speechSynthesis.resume();
        setStatus('playing');
        return;
      }
      runIdRef.current += 1;
      const currentRun = runIdRef.current;
      window.speechSynthesis.cancel();
      queueRef.current = chunks;
      indexRef.current = 0;
      setActiveTarget(target);
      setStatus('playing');
      speakNext(currentRun);
    },
    [activeTarget, speakNext, status, supported]
  );

  const pause = useCallback(() => {
    if (!supported || status !== 'playing') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, [status, supported]);

  const resume = useCallback(() => {
    if (!supported || status !== 'paused') return;
    window.speechSynthesis.resume();
    setStatus('playing');
  }, [status, supported]);

  return {
    supported,
    status,
    activeTarget,
    activeLang,
    rate,
    setRate,
    play,
    pause,
    resume,
    stop,
  };
}
