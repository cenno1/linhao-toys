import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TrackedLink from "@/components/TrackedLink";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

const path = "/case-studies/ultra-soft-slow-rebound-squishy";
const url = absoluteUrl(path);
const title = "Ultra-Soft Slow-Rebound Squishy | From Concept to Sample";
const description = "Compare an original concept, a 100 × 70 × 53 mm 3D drawing and a 30-second real-time squeeze video of a custom squishy with an ultra-slow rebound.";
const media = "/images/cases/slow-rebound";
const film = "/videos/slow-rebound-hand-release.mp4";
const poster = media + "/in-hand.webp";
const cover = media + "/concept.webp";
const published = "2026-12-21";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: path },
  openGraph: {
    title, description, url, type: "article",
    images: [{ url: cover, width: 920, height: 660, alt: "Pale blue bean-shaped squishy concept with a curved grip" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

const schema = [
  {
    "@context": "https://schema.org", "@type": "Article",
    headline: title, description, mainEntityOfPage: url,
    datePublished: published, dateModified: published, inLanguage: "en",
    author: { "@id": SITE_URL + "/#organization" },
    publisher: { "@id": SITE_URL + "/#organization" },
    image: [cover, media + "/drawing.webp", poster, media + "/sequence.webp"].map(absoluteUrl),
    video: { "@id": url + "#demo" },
  },
  {
    "@context": "https://schema.org", "@type": "VideoObject", "@id": url + "#demo",
    name: "Ultra-soft squishy sample squeezed and released by hand",
    description: "One continuous squeeze and release at normal speed. The two rounded ends gradually fill out as the sample rests in an open hand.",
    thumbnailUrl: absoluteUrl(poster), contentUrl: absoluteUrl(film),
    uploadDate: "2026-12-21", duration: "PT30S",
  },
];

export default function SlowReboundCase() {
  return (
    <main>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <article className="bg-white text-slate-950">
        <header className="bg-[#eff5fc]">
          <div className="shell grid items-center gap-8 py-9 md:grid-cols-[1.2fr_1fr] md:gap-12 md:py-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Custom squishy case study</p>
              <h1 className="mt-4 text-4xl font-black leading-[1.06] tracking-tight lg:text-6xl">
                An ultra-soft squishy with an ultra-slow rebound
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-700">
                This palm-sized sample folds easily in one hand and gradually regains its shape after release.
                The drawing defined the curve. The physical sample showed how that curve changes after a squeeze.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <TrackedLink href="/contact" method="quote" location="slow_rebound_case" className="btn btn-primary">
                  Request a custom sample
                </TrackedLink>
                <a href="#design" className="text-sm font-bold text-blue-700! hover:underline">Compare the drawings ↓</a>
              </div>
            </div>
            <figure className="mx-auto w-full max-w-[452px]">
              <video id="demo" aria-label="A hand compresses and releases the pale blue sample" aria-describedby="demo-caption"
                className="aspect-square w-full rounded-3xl bg-slate-900 shadow-lg" controls playsInline preload="none"
                width={544} height={544} poster={poster}>
                <source src={film} type="video/mp4" />
                <track kind="captions" src="/videos/slow-rebound-hand-release.vtt" srcLang="en" label="English" default />
                <a href={film}>Open the real-time sample video</a>
              </video>
              <figcaption id="demo-caption" className="mt-3 flex justify-between gap-2 text-sm font-bold text-slate-600">
                <span>Physical sample</span><span>30 seconds · Original speed</span>
              </figcaption>
            </figure>
          </div>
        </header>

        <section id="design" className="shell scroll-mt-20 py-12 sm:py-16">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">From a curved outline to a three-dimensional grip</h2>
          <div className="mt-7 grid gap-8 md:grid-cols-2">
            <figure>
              <Image width={920} height={660} src={cover} alt="Client concept with one broad end, a shallow dip and a smaller rounded end"
                sizes="(min-width: 1220px) 574px, (min-width: 768px) 48vw, 100vw" className="aspect-[4/3] w-full rounded-2xl object-cover" />
              <figcaption className="mt-5">
                <h3 className="text-xl font-bold">01 · Client concept</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  The larger end rises above the smaller one. A shallow dip connects them.
                  That dip gives the thumb a place to rest, but the front view alone leaves one question open. How thick should the grip be?
                </p>
              </figcaption>
            </figure>
            <figure>
              <Image width={858} height={660} src={media + "/drawing.webp"} alt="Four 3D views showing a 100 mm width, 70 mm height and 53 mm depth"
                sizes="(min-width: 1220px) 574px, (min-width: 768px) 48vw, 100vw" className="aspect-[4/3] w-full rounded-2xl border border-slate-200 object-contain" />
              <figcaption className="mt-5">
                <h3 className="text-xl font-bold">02 · 3D drawing</h3>
                <p className="mt-2 leading-7 text-slate-600">
                  The drawing specifies <strong>100 mm wide × 70 mm high × 53 mm deep</strong>. The side view shows how much of the palm the sample will fill.
                  These dimensions come from the drawing. Confirm the finished size by measuring an uncompressed sample.
                </p>
              </figcaption>
            </figure>
          </div>
          <p className="mt-6 text-sm text-slate-500">Both images are design references. Client branding has been removed for privacy.</p>
        </section>

        <section className="bg-slate-950 py-12 text-white sm:py-16">
          <div className="shell">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">03 · What happens after release?</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-200">
              Watch the lower curve at 00:04.5 and again at 00:27.
              It starts narrow and tucked inward, then gradually rounds out as the hand stays open.
            </p>
            <figure className="mt-7">
              <Image width={1600} height={400} src={media + "/sequence.webp"} unoptimized
                alt="Four stills from the same take show compression, release and the gradual return of the lower curve"
                className="h-auto w-full rounded-xl" />
              <figcaption className="mt-3 grid grid-cols-4 text-center text-xs font-bold tabular-nums sm:text-base">
                {["00:00.5", "00:04.5", "00:10", "00:27"].map(time => <span key={time}>{time}</span>)}
              </figcaption>
            </figure>
            <p className="mt-6 max-w-3xl text-sm leading-6 text-slate-300">
              Times mark positions in the video. The clip shows one hand squeeze with no fixed force or recovery threshold.
              It cannot establish a guaranteed rebound time. We cropped the frame and removed the audio, keeping the sequence continuous.
            </p>
          </div>
        </section>

        <section className="shell grid gap-8 py-12 md:grid-cols-2 md:gap-14 sm:py-16">
          <div>
            <h2 className="text-3xl font-black tracking-tight">How to specify softness and rebound separately</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Softness is how much pressure it takes to compress the sample. Rebound is how quickly it returns after you let go.
              Two samples can feel equally soft and still recover at different speeds.
            </p>
            <p className="mt-4 leading-7 text-slate-700">
              For a repeatable comparison, agree on a starting thickness, how far to compress each sample, how long to hold it and what counts as recovered.
              Compare the samples at the same temperature and film them from the same angle.
            </p>
            <Link href="/resources/custom-squishy-toy-sample-approval-checklist" className="mt-5 inline-block font-bold text-blue-700! hover:underline">
              Review the sample approval checklist →
            </Link>
          </div>
          <aside className="rounded-3xl bg-blue-50 p-7 sm:p-9">
            <h2 className="text-2xl font-black">What should your sample feel like?</h2>
            <p className="mt-4 leading-7 text-slate-700">
              Send your own sketch, front and side dimensions, desired squeeze feel and a short video showing the rebound you like.
              Include your estimated quantity and destination so we can plan sampling and pricing.
            </p>
            <TrackedLink className="btn btn-primary mt-6" href="/contact" method="quote" location="slow_rebound_case_bottom">
              Send your design brief
            </TrackedLink>
          </aside>
        </section>
      </article>
      <Footer />
    </main>
  );
}
