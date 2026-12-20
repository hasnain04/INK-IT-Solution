import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { siteAudio } from '../data/audio';

interface SoundContextValue {
  /** Visitor preference — background music on or off. Click sounds are unaffected. */
  enabled: boolean;
  /** True while background music is actually playing. */
  playing: boolean;
  toggle: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);
/** New key so every visitor starts with music on under the current settings. */
const STORAGE_KEY = 'ink-music-enabled-v3';

/** Elements that make a click sound. Text entry fields are deliberately excluded. */
const CLICKABLE =
'a[href], button, summary, [role="button"], [role="tab"], [role="link"], [role="menuitem"], [role="option"], [role="switch"], label:has(> input[type="radio"]), label:has(> input[type="checkbox"]), input[type="radio"], input[type="checkbox"], input[type="submit"], input[type="button"], select';

/**
 * Music is ON every time the site opens. A mute only lasts for the current
 * visit — it is no longer saved, because a stored "muted" choice (including
 * one left over from the removed entry screen's "Enter without sound") was
 * keeping the music off on every later visit.
 */
function readPreference(): boolean {
  try {
    // Clear any old saved mute so it can't keep the music off.
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem('ink-music-enabled-v2');
    window.localStorage.removeItem('ink-sound-enabled');
  } catch {

    // Storage unavailable — nothing to clear.
  }return siteAudio.enabledByDefault;
}

type AudioContextCtor = typeof AudioContext;

export function SoundProvider({ children }: {children: React.ReactNode;}) {
  const [enabled, setEnabled] = useState(readPreference);
  const [playing, setPlaying] = useState(false);
  const enabledRef = useRef(enabled);

  const musicRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrame = useRef<number>();
  const ctxRef = useRef<AudioContext | null>(null);
  const clickBuffer = useRef<AudioBuffer | null>(null);
  const clickPool = useRef<HTMLAudioElement[]>([]);
  const poolIndex = useRef(0);
  const lastClick = useRef(0);

  /* ---------- Background music ---------- */

  const cancelFade = () => {
    if (fadeFrame.current) cancelAnimationFrame(fadeFrame.current);
    fadeFrame.current = undefined;
  };

  const fadeTo = useCallback((target: number, duration: number, onDone?: () => void) => {
    const audio = musicRef.current;
    if (!audio) return;
    cancelFade();
    const from = audio.volume;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      audio.volume = Math.max(0, Math.min(1, from + (target - from) * t));
      if (t < 1) fadeFrame.current = requestAnimationFrame(tick);else
      {
        fadeFrame.current = undefined;
        onDone?.();
      }
    };
    fadeFrame.current = requestAnimationFrame(tick);
  }, []);

  /**
   * Brings playback in line with what should be happening right now:
   * music plays only while sound is enabled and the tab is visible.
   * Every path (toggle, first interaction, tab switch, late-resolving play())
   * goes through here, so nothing can restart music the visitor muted.
   */
  /**
   * `gesture` is true when called from a real user interaction (tap, click, key).
   * Outside a gesture, browsers may refuse audible playback; in that case the
   * track starts playing *silently* from page load (browsers always allow muted
   * playback) and is un-muted with a fade on the visitor's first interaction —
   * so the music is already running and becomes audible instantly.
   */
  const syncMusic = useCallback(
    (gesture = false) => {
      const audio = musicRef.current;
      if (!audio) return;
      const shouldPlay = enabledRef.current && !document.hidden;

      if (!shouldPlay) {
        if (audio.paused) {
          cancelFade();
          return;
        }
        if (audio.muted) {
          audio.pause();
          return;
        }
        fadeTo(0, siteAudio.music.fadeOutMs, () => {
          // Re-check in case sound was switched back on mid-fade.
          if (!enabledRef.current || document.hidden) audio.pause();
        });
        return;
      }

      const fadeIn = () => {
        // The visitor may have muted while play() was still pending.
        if (!enabledRef.current || document.hidden) {
          audio.pause();
          return;
        }
        fadeTo(siteAudio.music.volume, siteAudio.music.fadeInMs);
      };

      if (!audio.paused) {
        if (audio.muted) {
          // Silent pre-roll running — only a gesture may un-mute it.
          if (!gesture) return;
          cancelFade();
          audio.volume = 0;
          audio.muted = false;
        }
        fadeIn();
        return;
      }

      cancelFade();
      audio.volume = 0;
      audio.muted = false;
      audio.
      play().
      then(fadeIn).
      catch(() => {
        // Audible autoplay blocked — start silently so the music is already
        // running; the first interaction un-mutes it.
        if (!enabledRef.current || document.hidden) return;
        audio.muted = true;
        audio.play().catch(() => undefined);
      });
    },
    [fadeTo]
  );

  // One music element for the whole session, so page navigation never restarts it.
  useEffect(() => {
    const audio = new Audio(siteAudio.music.src);
    audio.loop = siteAudio.music.loop;
    audio.preload = 'auto';
    audio.volume = 0;
    audio.setAttribute('playsinline', '');
    musicRef.current = audio;

    // The toggle reflects the element's real state, not an assumption.
    // `playing` means actually audible: running and not in silent pre-roll.
    const isAudible = () => !audio.paused && !audio.muted;
    const onState = () => setPlaying(isAudible());
    const stateEvents = ['playing', 'pause', 'ended', 'volumechange'] as const;
    stateEvents.forEach((name) => audio.addEventListener(name, onState));

    // Start on load — audibly where the browser allows it, otherwise silently.
    syncMusic();
    // Retry once the track has buffered, in case the first attempt was too early.
    const onReady = () => {
      if (enabledRef.current && audio.paused) syncMusic();
    };
    audio.addEventListener('canplaythrough', onReady, { once: true });

    /*
     * Make it audible on the visitor's very first interaction anywhere on the page.
     * Only events browsers treat as a real "user activation" are used (phones do
     * not count touchstart/pointerdown). Each event retries until it's audible.
     */
    const events: (keyof DocumentEventMap)[] = ['pointerup', 'touchend', 'mousedown', 'click', 'keydown'];
    const unlock = (event: Event) => {
      ctxRef.current?.resume().catch(() => undefined);
      if (!enabledRef.current || isAudible() || document.hidden) return;
      // The toggle handles its own click (it mutes or unmutes).
      const target = event.target as Element | null;
      if (target?.closest?.('[data-sound-toggle]')) return;
      if (event instanceof KeyboardEvent && event.key === 'Escape') return;
      syncMusic(true);
    };
    events.forEach((name) => document.addEventListener(name, unlock, true));

    const onVisibility = () => syncMusic();
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      events.forEach((name) => document.removeEventListener(name, unlock, true));
      document.removeEventListener('visibilitychange', onVisibility);
      stateEvents.forEach((name) => audio.removeEventListener(name, onState));
      audio.removeEventListener('canplaythrough', onReady);
      cancelFade();
      audio.pause();
      musicRef.current = null;
    };
  }, [syncMusic]);

  /* ---------- Click sound ---------- */

  // Decoded Web Audio buffer for zero-latency playback, with a small pool of
  // <audio> elements as a fallback if decoding isn't possible.
  useEffect(() => {
    clickPool.current = Array.from({ length: 4 }, () => {
      const el = new Audio(siteAudio.click.src);
      el.preload = 'auto';
      el.volume = siteAudio.click.volume;
      return el;
    });

    const Ctor: AudioContextCtor | undefined =
    window.AudioContext ?? (window as unknown as {webkitAudioContext?: AudioContextCtor;}).webkitAudioContext;
    if (!Ctor) return;
    let cancelled = false;
    const ctx = new Ctor();
    ctxRef.current = ctx;
    fetch(siteAudio.click.src).
    then((response) => response.arrayBuffer()).
    then((data) => new Promise<AudioBuffer>((resolve, reject) => ctx.decodeAudioData(data, resolve, reject))).
    then((buffer) => {
      if (!cancelled) clickBuffer.current = buffer;
    }).
    catch(() => {
      clickBuffer.current = null;
    });
    return () => {
      cancelled = true;
      ctx.close().catch(() => undefined);
      ctxRef.current = null;
    };
  }, []);

  const playClick = useCallback(() => {
    const now = performance.now();
    if (now - lastClick.current < 60) return; // avoid stacking on double events
    lastClick.current = now;

    const ctx = ctxRef.current;
    const buffer = clickBuffer.current;
    if (ctx && buffer) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => undefined);
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      gain.gain.value = siteAudio.click.volume;
      source.buffer = buffer;
      source.connect(gain).connect(ctx.destination);
      source.start(0);
      return;
    }
    const pool = clickPool.current;
    if (!pool.length) return;
    const el = pool[poolIndex.current % pool.length];
    poolIndex.current += 1;
    el.currentTime = 0;
    el.play().catch(() => undefined);
  }, []);

  // One delegated listener covers every interactive element on every page.
  useEffect(() => {
    // Click sounds are independent of the music toggle — they always play.
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const el = (event.target as Element | null)?.closest?.(CLICKABLE);
      if (!el || el.closest('[data-no-click-sound]')) return;
      if ((el as HTMLButtonElement).disabled || el.getAttribute('aria-disabled') === 'true') return;
      playClick();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const el = (event.target as Element | null)?.closest?.(CLICKABLE);
      if (!el || el.closest('[data-no-click-sound]') || el.tagName === 'SELECT') return;
      playClick();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [playClick]);

  /* ---------- Preference ---------- */

  // The icon is purely mute / unmute.
  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    // Runs inside the click, so turning sound on satisfies autoplay rules.
    syncMusic(true);
  }, [syncMusic]);

  const value = useMemo(() => ({ enabled, playing, toggle }), [enabled, playing, toggle]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) throw new Error('useSound must be used inside SoundProvider');
  return context;
}