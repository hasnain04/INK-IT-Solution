/**
 * Site-wide audio configuration.
 * Internal settings only — none of these values are shown to visitors.
 * Volumes are 0–1; times are milliseconds.
 */
export const siteAudio = {
  music: {
    /** MP3 background track. */
    src: "/paulyudin-piano-piano-music-508963.mp3",
    /** 6.5% — within the recommended 5–8% range. */
    volume: 0.065,
    loop: true,
    fadeInMs: 2000,
    fadeOutMs: 2000
  },
  click: {
    src: "/futuristic-ui-click-davies-aguirre-2-2-00-01.mp3",
    volume: 0.45
  },
  /**
   * Sound ON by default: music autoplays as soon as the browser allows it.
   * Visitors can mute with the Sound On/Off toggle; their choice is remembered.
   */
  enabledByDefault: true
};