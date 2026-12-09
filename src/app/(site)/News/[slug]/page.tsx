import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getEventBySlug } from '@/lib/data/events';

function getArticleParagraphs(body: string) {
  const sentenceSegmenter = new Intl.Segmenter('en', {
    granularity: 'sentence',
  });

  return body
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .flatMap((paragraph) => {
      const sentences = Array.from(
        sentenceSegmenter.segment(paragraph),
        ({ segment }) => segment.trim()
      ).filter(Boolean);

      if (sentences.length <= 3) return [paragraph];

      const readableParagraphs: string[] = [];
      for (let index = 0; index < sentences.length; index += 3) {
        readableParagraphs.push(sentences.slice(index, index + 3).join(' '));
      }
      return readableParagraphs;
    });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event || !event.body) notFound();

  const paragraphs = getArticleParagraphs(event.body);

  return (
    <main className="relative isolate min-h-screen bg-[#f7f6f2] text-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-slate-800"
      />
      <article className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <Link
          href="/News"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#c95508]"
        >
          <span aria-hidden="true">←</span> All stories
        </Link>

        <header className="mt-8 max-w-4xl border-b border-slate-900/15 pb-8 sm:mt-10 sm:pb-10">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#c95508]">
            TedPrime Journal <span className="px-1 text-slate-400">/</span>{' '}
            {event.date}
          </p>
          <h1 className="text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
            {event.headline}
          </h1>
          {event.description && (
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 sm:text-xl">
              {event.description}
            </p>
          )}
        </header>

        <figure className="mt-8 overflow-hidden rounded-xl sm:mt-10">
          <div className="relative aspect-[16/9] bg-gradient-to-br from-slate-900 via-slate-800 to-[#a8430b]">
            {event.imageUrl ? (
              <Image
                src={event.imageUrl}
                alt={event.headline}
                fill
                priority
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="absolute inset-0 flex items-end p-6 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                  TedPrime Journal
                </span>
              </div>
            )}
          </div>
        </figure>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <section aria-label="Article" className="min-w-0 max-w-3xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              The story
            </p>
            <div className="space-y-6 text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          <aside className="h-fit rounded-xl border border-slate-900/10 bg-white p-6 lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c95508]">
              From TedPrime
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              News, milestones and perspectives from across our work.
            </p>
            <div className="my-5 border-t border-slate-900/10" />
            <Link
              href="/News"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-[#c95508]"
            >
              Explore all stories <span aria-hidden="true">→</span>
            </Link>
          </aside>
        </div>

        <footer className="mt-12 border-t border-slate-900/15 pt-6">
          <Link
            href="/News"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#c95508]"
          >
            <span aria-hidden="true">←</span> Back to all stories
          </Link>
        </footer>
      </article>
    </main>
  );
}
