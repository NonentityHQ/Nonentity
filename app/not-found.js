import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <div className="wrap page nf">
      <p className="eyebrow">Error 404</p>
      <h1 className="serif">This page doesn’t exist.</h1>
      <p className="lead">The link may be old or mistyped. Here are some places worth going instead.</p>
      <div className="cta-row">
        <Link className="btn p" href="/">Back to home</Link>
        <Link className="btn o" href="/work">See our work</Link>
        <Link className="btn o" href="/blog">Read the blog</Link>
      </div>
    </div>
  );
}
