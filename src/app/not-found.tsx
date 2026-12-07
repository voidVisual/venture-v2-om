import Link from "next/link";

export default function NotFound() {
  return (
    <main className="sc">
      <div className="w">
        <span className="eyebrow">Page not found</span>
        <h1>Let’s get you back on solid ground.</h1>
        <p className="lead">This page may have moved. Explore our services or tell us about your project.</p>
        <div className="bt-big-cluster" style={{ marginTop: 28 }}>
          <Link className="b" href="/">Back to home</Link>
          <Link className="b o" href="/contact">Contact our team</Link>
        </div>
      </div>
    </main>
  );
}
