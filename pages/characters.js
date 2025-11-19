import Head from 'next/head'
import Link from 'next/link'

export default function Characters() {
  return (
    <>
      <Head><title>Characters | Sriram Universe</title></Head>
      <div className="cursor-spaceship" id="cursor"></div>
      <main className="page">
        <h1>Characters Planet</h1>
        <p>Add character sheets, poses, and lore here.</p>
        <div className="cards">
          <div className="card">Character 1</div>
          <div className="card">Character 2</div>
          <div className="card">Character 3</div>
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
