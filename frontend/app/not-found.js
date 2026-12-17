export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="state-page">
      <p className="mono page-label">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or has moved.</p>
      <p className="actions">
        <a className="btn" href="/">Go home</a>
        <a className="btn ghost" href="/projects">See projects</a>
      </p>
    </main>
  );
}
