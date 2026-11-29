import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -z-10 size-[32rem] -translate-1/2 rounded-full bg-base-content/5 blur-[120px]"
      />
      <p className="font-mono text-xs tracking-[0.3em] text-secondary uppercase">Error 404</p>
      <h1 className="text-gradient mt-4 font-display text-8xl font-bold md:text-9xl">Lost in space</h1>
      <p className="mt-6 max-w-md text-lg text-base-content/70">
        This page drifted out of orbit. Let&apos;s get you back to somewhere familiar.
      </p>
      <Link href="/" className="btn btn-primary mt-10 rounded-full px-8">
        Back home
      </Link>
    </main>
  );
}
