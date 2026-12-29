import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F5F5]">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col items-start justify-center px-5 py-32 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#737373]">
          404 / Not Found
        </p>
        <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#999999]">
          The project or route you requested could not be found. Return to the portfolio home page to explore available projects.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2.5 text-sm font-medium text-[#090909] transition-colors hover:bg-[#E5E5E5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </main>
    </div>
  );
}
