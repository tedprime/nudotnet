import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { getEvents } from '@/lib/data/events';

function getStoryHref(slug: string | null, link: string | null) {
  return slug ? `/News/${slug}` : link;
}

function StoryLink({
  href,
  external = false,
  className,
  children,
}: {
  href: string | null;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  if (!href) return <>{children}</>;

  return (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}

function StoryImage({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string | null;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-[4/3] shrink-0 overflow-hidden rounded-lg bg-gradient-to-br from-slate-800 via-slate-700 to-[#ef6e11]">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="absolute inset-0 flex items-end p-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
            TedPrime Journal
          </span>
        </div>
      )}
    </div>
  );
}

export default async function NewsPage() {
  const events = await getEvents();
  const [lead, ...remainingStories] = events;
  const supportingStories = remainingStories.slice(0, 2);
  const latestStories = remainingStories.slice(2);

  return (
    <main className="relative isolate min-h-screen bg-[#f7f6f2] text-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-slate-800"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pt-36 lg:px-8">
        <header className="mb-10 border-b border-slate-900/15 pb-8 sm:mb-12 sm:pb-10">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-[#c95508]">
            TedPrime · News & Perspectives
          </p>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              The TedPrime
              <br className="hidden sm:block" /> Journal
            </h1>
            <p className="max-w-sm text-base leading-relaxed text-slate-600 sm:text-lg">
              Stories, milestones and ideas shaping a more capable future.
            </p>
          </div>
        </header>

        {lead ? (
          <>
            <section
              aria-labelledby="featured-heading"
              className="mb-14 sm:mb-20"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#ef6e11]" />
                <h2
                  id="featured-heading"
                  className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600"
                >
                  In focus
                </h2>
              </div>

              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.8fr)] lg:gap-10">
                <article className="group min-w-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-[#a8430b] sm:aspect-[16/9] lg:aspect-[1.45/1]">
                    {lead.imageUrl && (
                      <Image
                        src={lead.imageUrl}
                        alt={lead.headline}
                        fill
                        priority
                        sizes="(min-width: 1024px) 65vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8 lg:p-10">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                        Featured story{' '}
                        <span className="px-1.5 text-[#ff9a54]">/</span>{' '}
                        {lead.date}
                      </p>
                      <h2
                        id="lead-story"
                        className="max-w-3xl text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
                      >
                        <StoryLink
                          href={getStoryHref(lead.slug, lead.link)}
                          external={!lead.slug && lead.external}
                          className="transition-colors hover:text-white/80"
                        >
                          {lead.headline}
                        </StoryLink>
                      </h2>
                      <p className="mt-3 line-clamp-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                        {lead.description}
                      </p>
                      <StoryLink
                        href={getStoryHref(lead.slug, lead.link)}
                        external={!lead.slug && lead.external}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-white/80"
                      >
                        Explore story <span aria-hidden="true">→</span>
                      </StoryLink>
                    </div>
                  </div>
                </article>

                <aside
                  aria-labelledby="editors-picks-heading"
                  className="flex min-w-0 flex-col"
                >
                  <div className="mb-4 border-b border-slate-900/15 pb-3">
                    <h2
                      id="editors-picks-heading"
                      className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600"
                    >
                      More to explore
                    </h2>
                  </div>
                  <div className="flex flex-col divide-y divide-slate-900/15">
                    {supportingStories.map((story) => (
                      <article
                        key={story.id}
                        className="group flex gap-4 py-4 first:pt-0"
                      >
                        <div className="w-28 sm:w-36">
                          <StoryImage
                            src={story.imageUrl}
                            alt={story.headline}
                            sizes="(min-width: 640px) 144px, 112px"
                          />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col items-start">
                          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            {story.date}
                          </p>
                          <h3 className="text-base font-bold leading-snug sm:text-lg">
                            <StoryLink
                              href={getStoryHref(story.slug, story.link)}
                              external={!story.slug && story.external}
                              className="transition-colors group-hover:text-[#c95508]"
                            >
                              {story.headline}
                            </StoryLink>
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                            {story.description}
                          </p>
                        </div>
                      </article>
                    ))}
                    {supportingStories.length === 0 && (
                      <p className="py-4 text-sm leading-relaxed text-slate-600">
                        More stories will appear here as they are published.
                      </p>
                    )}
                  </div>
                </aside>
              </div>
            </section>

            {latestStories.length > 0 && (
              <section aria-labelledby="latest-heading">
                <div className="mb-6 flex items-end justify-between gap-4 border-b border-slate-900/15 pb-4">
                  <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#c95508]">
                      From TedPrime
                    </p>
                    <h2
                      id="latest-heading"
                      className="text-2xl font-bold tracking-tight sm:text-3xl"
                    >
                      Latest stories
                    </h2>
                  </div>
                  <p className="hidden text-sm text-slate-500 sm:block">
                    News, updates and milestones
                  </p>
                </div>

                <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {latestStories.map((story) => (
                    <article key={story.id} className="group min-w-0">
                      <StoryLink
                        href={getStoryHref(story.slug, story.link)}
                        external={!story.slug && story.external}
                        className="mb-4 block overflow-hidden rounded-lg"
                      >
                        <StoryImage
                          src={story.imageUrl}
                          alt={story.headline}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        />
                      </StoryLink>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {story.date}
                      </p>
                      <h3 className="text-xl font-bold leading-snug">
                        <StoryLink
                          href={getStoryHref(story.slug, story.link)}
                          external={!story.slug && story.external}
                          className="transition-colors group-hover:text-[#c95508]"
                        >
                          {story.headline}
                        </StoryLink>
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
                        {story.description}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="rounded-xl border border-slate-900/10 bg-white px-6 py-16 text-center sm:py-24">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c95508]">
              The TedPrime Journal
            </p>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
              New stories are on their way.
            </h2>
            <p className="mx-auto mt-3 max-w-lg leading-relaxed text-slate-600">
              Check back soon for news, milestones and perspectives from across
              TedPrime.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
