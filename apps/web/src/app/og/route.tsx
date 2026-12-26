import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {ImageResponse} from 'next/og';

function loadFont(file: string) {
  return readFile(join(process.cwd(), 'src/assets/fonts', file));
}

async function loadLogo() {
  const png = await readFile(join(process.cwd(), 'src/app/icon.png'), 'base64');
  return `data:image/png;base64,${png}`;
}

function truncate(value: string, length: number) {
  return value.length > length ? `${value.slice(0, length - 1).trimEnd()}…` : value;
}

export async function GET(request: Request) {
  const {searchParams} = new URL(request.url);
  const title = truncate(searchParams.get('title') ?? 'B2B PR for technology companies', 110);
  const description = truncate(
    searchParams.get('description') ?? 'Clarity. Credibility. Cut-through.',
    180,
  );
  const type = truncate(searchParams.get('type') ?? 'B2B PR', 24).toUpperCase();
  const [poppins, openSans, logo] = await Promise.all([
    loadFont('poppins-700.ttf'),
    loadFont('opensans-400.ttf'),
    loadLogo(),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'radial-gradient(circle at top right, rgba(0, 184, 150, 0.16), transparent 30%), linear-gradient(135deg, #0D1B2A 0%, #1E2F44 52%, #2E4057 100%)',
          color: 'white',
          fontFamily: 'Open Sans',
          padding: '56px 64px',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 8,
            background: 'linear-gradient(90deg, #C9952A 0%, rgba(0, 184, 150, 0.7) 100%)',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={logo} width={58} height={58} />

            <div style={{display: 'flex', flexDirection: 'column'}}>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: '0.18em',
                }}
              >
                CORE
              </div>
              <div
                style={{
                  fontSize: 11,
                  textTransform: 'uppercase',
                  letterSpacing: '0.3em',
                  color: 'rgba(255,255,255,0.65)',
                }}
              >
                Communications
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '10px 16px',
              borderRadius: 9999,
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#00D4AA',
              fontSize: 16,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            {type}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
            maxWidth: 920,
          }}
        >
          <div
            style={{
              width: 160,
              height: 3,
              background: 'linear-gradient(90deg, #C9952A 0%, rgba(0, 184, 150, 0.22) 100%)',
              borderRadius: 9999,
            }}
          />
          <div
            style={{
              fontFamily: 'Poppins',
              fontSize: 74,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
            }}
          >
            {title}
          </div>
          <div
            style={{
              maxWidth: 760,
              fontSize: 24,
              lineHeight: 1.45,
              color: 'rgba(255,255,255,0.78)',
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 18,
            color: 'rgba(255,255,255,0.6)',
          }}
        >
          <div>Clarity. Credibility. Cut-through.</div>
          <div>corecommunication.biz</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {name: 'Poppins', data: poppins, style: 'normal', weight: 700},
        {name: 'Open Sans', data: openSans, style: 'normal', weight: 400},
      ],
    },
  );
}
