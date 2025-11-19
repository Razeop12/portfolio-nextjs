import Head from 'next/head'
import Link from 'next/link'

export default function About() {
  return (
    <>
      <Head><title>About Me | Sriram Universe</title></Head>
      <div className="cursor-spaceship" id="cursor"></div>
      <main className="page">
        <h1>About Me</h1>
        <p>I am Koteru Sriram Reddy. I create games, animations, and characters inspired by mythology and space.</p>
        <p>Use this space to talk about your dream AAA studio, your skills, tools, and what kind of worlds you want to build.</p>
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
