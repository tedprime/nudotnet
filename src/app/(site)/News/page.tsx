import Link from 'next/link';
import { getEvents } from '@/lib/data/events';

export default async function NewsPage() {
  const events = await getEvents();

  return (
    <main className="container py-16">
      <header className="mb-8">
        <p className="mb-3 font-medium text-[#ef6e11]">Events & News</p>
        <h1 className="text-4xl font-semibold text-black">News at TedPrime</h1>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {events.map((event) => {
          const href = event.slug ? `/News/${event.slug}` : event.link;
          const target = !event.slug && event.external ? '_blank' : undefined;
          const description =
            event.description.length > 220
              ? `${event.description.slice(0, 220).trimEnd()}...`
              : event.description;

          return (
            <article key={event.id} className="rounded-md border p-5">
              <p className="mb-3 text-sm text-black/70">{event.date}</p>
              <h2 className="mb-3 text-xl font-semibold">
                {href ? (
                  <Link href={href} target={target} className="hover:text-[#ef6e11]">
                    {event.headline}
                  </Link>
                ) : (
                  event.headline
                )}
              </h2>
              <p className="mb-4 text-black/80">{description}</p>
              {href && (
                <Link
                  href={href}
                  target={target}
                  rel={target === '_blank' ? 'noreferrer' : undefined}
                  className="text-[#ef6e11] underline"
                >
                  Read more
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </main>
  );
}

