import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
import { currentRole } from '@/content/selectors';
import { spaceGrotesk } from '@/lib/og-fonts';
import { colors, signalGradient } from '@/ui/tokens';

// Generated share card for every route (spec §6.4): name, title, the two wins, domain; 1200×630.
const role = currentRole();
const wins = profile.awards.map((a) => `${a.event} Winner ${a.year}`);

export const alt = `${profile.name} — ${profile.title}. ${role.title} at ${role.company}. ${wins.join(', ')}.`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const [firstName, ...rest] = profile.name.split(' ');
const surname = rest.join(' ');
const domain = new URL(profile.siteUrl).hostname.replace(/^www\./, '');

// lucide "trophy" (ISC), drawn inline because next/og cannot render React components from lucide-react.
const TROPHY = [
  'M6 9H4.5a2.5 2.5 0 0 1 0-5H6',
  'M18 9h1.5a2.5 2.5 0 0 0 0-5H18',
  'M4 22h16',
  'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
  'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
  'M18 2H6v7a6 6 0 0 0 12 0V2Z',
];

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px 64px',
          backgroundColor: colors.bg,
          backgroundImage: 'radial-gradient(circle at 1060px 0px, rgba(34, 211, 238, 0.20), rgba(11, 16, 32, 0) 640px)',
          fontFamily: 'Space Grotesk',
          color: colors.fg,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.15 }}>
            <span>{firstName}&nbsp;</span>
            {/* Padding keeps the descender of "y" inside the clipped gradient box. */}
            <span style={{ backgroundImage: signalGradient, backgroundClip: 'text', color: 'transparent', paddingBottom: 8 }}>
              {surname}
            </span>
          </div>
          <div style={{ display: 'flex', marginTop: 20, fontSize: 46, fontWeight: 500, letterSpacing: '-0.01em' }}>
            {profile.title}
          </div>
          <div style={{ display: 'flex', marginTop: 14, fontSize: 32, fontWeight: 400, color: colors.muted }}>
            {`${role.title} · ${role.company}`}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {wins.map((win, i) => (
            <div
              key={win}
              style={{ display: 'flex', alignItems: 'center', marginTop: i ? 12 : 0, fontSize: 30, fontWeight: 500, color: colors.award }}
            >
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={colors.award} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 16 }}>
                {TROPHY.map((d) => <path key={d} d={d} />)}
              </svg>
              {win}
            </div>
          ))}
          <div style={{ display: 'flex', height: 1, marginTop: 32, backgroundColor: colors.line.DEFAULT }} />
          <div style={{ display: 'flex', marginTop: 24, fontSize: 30, fontWeight: 500, color: colors.accent.DEFAULT }}>
            {domain}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await spaceGrotesk([400, 500, 700]) },
  );
}
