import Head from 'next/head'
import Link from 'next/link'

export default function Animation() {
  return (
    <>
      <Head><title>Animation | Sriram Universe</title></Head>
      <div className="cursor-spaceship" id="cursor"></div>
      <main className="page">
        <h1>Animation Planet</h1>
        <p>Add showreels, clips, and breakdowns here.</p>
        <div className="cards">
          <div className="card">Animation 1</div>
          <div className="card">Animation 2</div>
        </div>
        <Link href="/" className="back-link">← Back to Solar System</Link>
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
  );
}
