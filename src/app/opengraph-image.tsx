import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';
import { currentRole } from '@/content/selectors';
import { sora } from '@/lib/og-fonts';
import { colors, rainbowGradient } from '@/ui/tokens';

// Generated share card for every route (v3 "Aurora bento"): the home headline, name, employer and years,
// both hackathon wins on the warm tile, and the domain; 1200×630.
const role = currentRole();
const wins = profile.awards.map((a) => `${a.event} ${a.year}`);

export const alt = `${profile.name} — Data Scientist. Full stack of AI. ${role.company} · ${profile.yearsOfExperience} years. Winner of ${wins.join(' and ')}.`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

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
          padding: '60px 72px 56px',
          backgroundColor: colors.bg,
          // The site's glows: violet top-left, pink top-right.
          backgroundImage: [
            `radial-gradient(circle at 60px 0px, ${colors.glow.violet}88, ${colors.bg}00 560px)`,
            `radial-gradient(circle at 1160px 80px, ${colors.glow.pink}77, ${colors.bg}00 560px)`,
          ].join(', '),
          fontFamily: 'Sora',
          color: colors.fg,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 700, letterSpacing: '-0.02em' }}>{profile.name}</div>
          <div style={{ display: 'flex', fontSize: 26, fontWeight: 600, color: colors.muted }}>
            {`${role.company} · ${profile.yearsOfExperience} years`}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 104, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1.02 }}>
          <div style={{ display: 'flex' }}>Data Scientist.</div>
          {/* Padding keeps the descenders inside the clipped gradient box. */}
          <div style={{ display: 'flex', backgroundImage: rainbowGradient, backgroundClip: 'text', color: 'transparent', paddingBottom: 10 }}>
            Full stack of AI.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '22px 30px',
              borderRadius: 28,
              backgroundColor: colors.warm.from,
              backgroundImage: `linear-gradient(135deg, ${colors.warm.from}, ${colors.warm.to})`,
              color: colors.accent.ink,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', fontSize: 20, fontWeight: 700, letterSpacing: '0.08em' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={colors.accent.ink} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 10 }}>
                {TROPHY.map((d) => <path key={d} d={d} />)}
              </svg>
              {`${profile.awards.length}× HACKATHON WINNER`}
            </div>
            {wins.map((win) => (
              <div key={win} style={{ display: 'flex', marginTop: 6, fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>
                {win}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', fontSize: 30, fontWeight: 600, color: colors.accent.DEFAULT }}>{domain}</div>
        </div>
      </div>
    ),
    { ...size, fonts: await sora([600, 700, 800]) },
  );
}
