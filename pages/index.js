import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>Sriram Universe</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="cursor-spaceship" id="cursor"></div>

      <main className="universe">
        <h1 className="title">Welcome to My Universe</h1>
        <p className="subtitle">Koteru Sriram Reddy • Games • Animation • Characters</p>

        <div className="solar-system">
          <Link href="/about" className="sun">About Me</Link>

          <Link href="/games" className="planet planet-games">Games</Link>
          <Link href="/animation" className="planet planet-animation">Animation</Link>
          <Link href="/characters" className="planet planet-characters">Characters</Link>
        </div>

        <p className="hint">Hover planets • Click to enter a world</p>

        <audio id="bg-music" src="/music/theme.mp3" loop></audio>
        <button
          className="music-btn"
          onClick={() => {
            const audio = document.getElementById('bg-music');
            if (!audio) return;
            if (audio.paused) {
              audio.play();
            } else {
              audio.pause();
            }
          }}
        >
          Play / Pause Music
        </button>
      </main>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function (){
              const ship = document.getElementById('cursor');
              document.body.style.cursor = 'none';
              document.addEventListener('mousemove', (e) => {
                if (ship) {
                  ship.style.left = e.clientX + 'px';
                  ship.style.top = e.clientY + 'px';
                }
              });
            })();
          `,
        }}
      />
    </>
  )
}
