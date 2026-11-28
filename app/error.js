"use client";
export default function Error({ reset }) {
  return (
    <div className="wrap page nf">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="serif">We couldn’t load this page.</h1>
      <p className="lead">Please try again. If it keeps happening, email us and we will fix it.</p>
      <div className="cta-row"><button className="btn p" onClick={() => reset()}>Try again</button></div>
    </div>
  );
}
