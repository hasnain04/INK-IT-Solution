import type { AppRelease } from '../types/content';

/**
 * Apps published for public testing. Newest first.
 *
 * To add an app: copy an entry, give it a unique `slug`, and set `downloadUrl`.
 * For Google Drive files use the direct-download form:
 *   https://drive.google.com/uc?export=download&id=<FILE_ID>
 * and make sure the file is shared as "Anyone with the link".
 */
export const apps: AppRelease[] = [
{
  slug: 'amanah',
  name: 'Amanah',
  tagline: 'Live with Purpose — Track · Pray · Grow.',
  type: 'Islamic lifestyle & worship companion',
  description:
  'A calmer way to nurture your worship. Amanah brings prayer times, the Quran, hadith, duas, dhikr, and daily habits together in one beautifully themed app — with gentle reminders and progress tracking to help you stay consistent.',
  image: "/Amanah_Islamic_App_UI_Showcase.png",
  colors: { primary: '#0F4A3C', accent: '#D9B46A' },
  features: [
  { title: 'Prayer times', text: 'Location-based salah times with a countdown to the next prayer.' },
  { title: 'Quran library & audio', text: 'Read by surah or juz, bookmark, continue reading, and listen with the audio player.' },
  { title: 'Hadith, Dua & Dhikr', text: 'Authentic duas, daily hadith, and a built-in tasbih counter.' },
  { title: 'Smart reminders', text: 'Personal reminders for salah, Quran reading, dhikr, and daily amal.' },
  { title: 'Progress tracking', text: 'Salah, qaza, and dhikr tracking with goals and monthly insights.' },
  { title: 'User & admin accounts', text: 'Personal accounts, plus an admin role for guiding a group or family.' }],

  platform: 'Android',
  // Latest build (replaced the 18 Dec 2026 APK). Update `version` to the
  // app's real versionName (e.g. '1.1.0') when you know it.
  version: 'Beta · Updated build',
  requires: 'Android 7.0 or newer',
  releasedOn: '2026-12-20',
  downloadUrl: 'https://drive.google.com/uc?export=download&id=1lIBM--w7bqQRf-hFaoEKJ4woKHJ0K336',
  sourceUrl: 'https://drive.google.com/file/d/1lIBM--w7bqQRf-hFaoEKJ4woKHJ0K336/view?usp=sharing'
}];


export const installSteps = [
{
  title: 'Download the APK',
  text: 'Tap “Download APK” on your Android phone. If Google Drive opens, tap Download.'
},
{
  title: 'Allow the installation',
  text: 'Open the downloaded file. If asked, allow “Install unknown apps” for your browser or Files app.'
},
{
  title: 'Install and explore',
  text: 'Tap Install, open the app, and use it the way you normally would for a few days.'
},
{
  title: 'Share your feedback',
  text: 'Come back to this page and tell us what you liked, what broke, and what you would change.'
}];