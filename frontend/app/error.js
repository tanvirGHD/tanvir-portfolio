'use client';

export default function Error({ reset }) {
  return <main className="state-page">
    <p className="mono page-label">Something went wrong</p>
    <h1>This page could not load</h1>
    <p>Please try again in a moment.</p>
    <p className="actions">
      <button type="button" className="btn" onClick={() => reset()}>Try again</button>
      <a className="btn ghost" href="/">Go home</a>
    </p>
  </main>;
}
