'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io';

const Header = () => {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const closeOnDesktop = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) {
        setShowMobileNav(false);
      }
    };

    window.addEventListener('resize', closeOnDesktop);
    return () => window.removeEventListener('resize', closeOnDesktop);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (showMobileNav) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showMobileNav]);

  useEffect(() => {
    setShowMobileNav(false);
  }, [pathname]);

  return (
    <header className="relative z-[999] flex h-20 w-full items-center bg-white/95 px-4 shadow-sm backdrop-blur-md md:px-7">
      <div className="container flex w-full items-center justify-between gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-white">
          <Link href="/" aria-label="TedPrime home">
            <Image
              src="/images/logo.png"
              alt=""
              width={100}
              height={100}
              className="h-12 w-12 object-contain"
            />
          </Link>
        </div>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center rounded-full border border-slate-900/10 bg-slate-900/[0.03] py-1 lg:flex"
        >
          <ul className="flex list-none items-center justify-center space-x-1 px-2 text-slate-800 xl:space-x-2">
            <li>
              <Link
                href="/"
                className={`inline-flex h-10 w-max items-center justify-center rounded-full px-3 py-2 text-sm font-bold transition-colors hover:text-[#c95508] focus:outline-none xl:px-4 ${pathname === '/' ? 'bg-white text-black shadow-sm' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/solutions"
                className={`inline-flex h-10 w-max items-center justify-center rounded-full px-3 py-2 text-sm font-bold transition-colors hover:text-[#c95508] focus:outline-none xl:px-4 ${pathname === '/solutions' ? 'bg-white text-black shadow-sm' : ''}`}
              >
                Solutions
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={`inline-flex h-10 w-max items-center justify-center rounded-full px-3 py-2 text-sm font-bold transition-colors hover:text-[#c95508] focus:outline-none xl:px-4 ${pathname === '/about' ? 'bg-white text-black shadow-sm' : ''}`}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/projects"
                className={`inline-flex h-10 w-max items-center justify-center rounded-full px-3 py-2 text-sm font-bold transition-colors hover:text-[#c95508] focus:outline-none xl:px-4 ${pathname === '/projects' ? 'bg-white text-black shadow-sm' : ''}`}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                href="/News"
                className={`inline-flex h-10 w-max items-center justify-center rounded-full px-3 py-2 text-sm font-bold transition-colors hover:text-[#c95508] focus:outline-none xl:px-4 ${pathname.startsWith('/News') ? 'bg-white text-black shadow-sm' : ''}`}
              >
                News
              </Link>
            </li>
          </ul>
        </nav>
        <div className="ml-auto flex shrink-0 items-center">
          <Link
            href="/contact"
            className="hidden shrink-0 rounded-full bg-[#ef6e11] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#c95508] lg:inline-flex lg:items-center lg:justify-center"
          >
            Contact
          </Link>
          <nav aria-label="Mobile navigation" className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setShowMobileNav(!showMobileNav)}
              className="flex items-center justify-center rounded-md p-2 text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef6e11]"
              aria-label={showMobileNav ? 'Close menu' : 'Open menu'}
              aria-expanded={showMobileNav}
              aria-controls="mobile-navigation"
            >
              {showMobileNav ? (
                <IoMdClose size={28} />
              ) : (
                <GiHamburgerMenu size={24} />
              )}
            </button>

            {showMobileNav && (
              <button
                type="button"
                className="fixed inset-0 z-[998] cursor-default bg-black/40"
                onClick={() => setShowMobileNav(false)}
                aria-label="Close menu"
              />
            )}

            <div
              id="mobile-navigation"
              aria-hidden={!showMobileNav}
              inert={!showMobileNav}
              className={`fixed right-0 top-0 z-[999] flex h-screen w-[80%] max-w-sm flex-col overflow-y-auto bg-white px-6 pb-8 pt-6 shadow-2xl transition-transform duration-300 ease-in lg:hidden ${showMobileNav ? 'translate-x-0' : 'translate-x-full'}`}
            >
              <div className="flex items-center justify-between border-b border-slate-900/10 pb-5">
                <span className="text-sm font-bold tracking-wide text-slate-900">
                  TedPrime
                </span>
                <button
                  type="button"
                  onClick={() => setShowMobileNav(false)}
                  className="rounded-md p-2 text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef6e11]"
                  aria-label="Close menu"
                >
                  <IoMdClose size={24} />
                </button>
              </div>
              <ul className="mt-8 space-y-3">
                <li>
                  <Link
                    href="/"
                    className={`flex min-h-11 items-center rounded-lg px-4 py-2 text-sm font-bold transition-colors ${pathname === '/' ? 'bg-slate-100 text-[#c95508]' : 'text-slate-800 hover:bg-slate-50'}`}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/solutions"
                    className={`flex min-h-11 items-center rounded-lg px-4 py-2 text-sm font-bold transition-colors ${pathname === '/solutions' ? 'bg-slate-100 text-[#c95508]' : 'text-slate-800 hover:bg-slate-50'}`}
                  >
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className={`flex min-h-11 items-center rounded-lg px-4 py-2 text-sm font-bold transition-colors ${pathname === '/about' ? 'bg-slate-100 text-[#c95508]' : 'text-slate-800 hover:bg-slate-50'}`}
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    className={`flex min-h-11 items-center rounded-lg px-4 py-2 text-sm font-bold transition-colors ${pathname === '/projects' ? 'bg-slate-100 text-[#c95508]' : 'text-slate-800 hover:bg-slate-50'}`}
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/News"
                    className={`flex min-h-11 items-center rounded-lg px-4 py-2 text-sm font-bold transition-colors ${pathname.startsWith('/News') ? 'bg-slate-100 text-[#c95508]' : 'text-slate-800 hover:bg-slate-50'}`}
                  >
                    News
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#ef6e11] px-6 py-2 text-sm font-bold text-white transition-colors hover:bg-[#c95508]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
