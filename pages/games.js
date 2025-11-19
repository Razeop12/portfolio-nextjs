import Head from 'next/head'
import Link from 'next/link'

export default function Games() {
  return (
    <>
      <Head><title>Games | Sriram Universe</title></Head>
      <div className="cursor-spaceship" id="cursor"></div>
      <main className="page">
        <h1>Games Planet</h1>
        <p>Add your games here: screenshots, trailers, download links.</p>
        <div className="cards">
          <div className="card">Game 1</div>
          <div className="card">Game 2</div>
          <div className="card">Game 3</div>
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
