import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `Portofolio ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#11100E',
          color: '#F3EEE5',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 4, color: '#FF4D2E', textTransform: 'uppercase' }}>
          Pengembang Full Stack
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>
            {site.firstName}
          </div>
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2, color: '#FF4D2E' }}>
            {site.lastName}
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, color: '#A59D90' }}>
            {site.tagline}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, alignItems: 'center' }}>
          <div style={{ display: 'flex' }}>{site.location}</div>
          <div style={{ display: 'flex', color: '#FF4D2E' }}>{site.timeZoneLabel}</div>
        </div>
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: '100%', height: 10, background: '#FF4D2E', display: 'flex' }} />
      </div>
    ),
    size,
  );
}
