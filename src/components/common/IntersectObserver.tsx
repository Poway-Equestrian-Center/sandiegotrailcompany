'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

type Observed = HTMLElement & { _intersectionThreshold?: number };

/**
 * Scroll-in animations for elements with intersect:* classes, ported from AstroWind's BasicScripts
 * Observer. Elements get [no-intersect] until they scroll into view; the `intersect` CSS variant
 * (globals.css) then runs their animation. Re-runs on every client-side route change. As in the Astro
 * version, after a navigation, elements already on screen show at once without animating.
 */
export default function IntersectObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const isNavigation = (window as Window & { __sdtcObserved?: boolean }).__sdtcObserved === true;
    (window as Window & { __sdtcObserved?: boolean }).__sdtcObserved = true;

    const selectors = [
      '[class*=" intersect:"]',
      '[class*=":intersect:"]',
      '[class^="intersect:"]',
      '[class="intersect"]',
      '[class*=" intersect "]',
      '[class^="intersect "]',
      '[class$=" intersect"]',
    ];
    const elements = Array.from(document.querySelectorAll<Observed>(selectors.join(',')));
    const delayBetweenAnimations = 100;
    let animationCounter = 0;

    const getThreshold = (el: Element) => {
      if (el.classList.contains('intersect-full')) return 0.99;
      if (el.classList.contains('intersect-half')) return 0.5;
      if (el.classList.contains('intersect-quarter')) return 0.25;
      return 0;
    };

    elements.forEach((el) => {
      el.setAttribute('no-intersect', '');
      el._intersectionThreshold = getThreshold(el);
    });

    if (isNavigation) {
      const vh = window.innerHeight;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh && rect.bottom > 0) {
          el.removeAttribute('no-intersect');
          el.setAttribute('data-animated', 'true');
          el.style.animationDuration = '0s';
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          requestAnimationFrame(() => {
            const target = entry.target as Observed;
            const threshold = target._intersectionThreshold ?? 0;

            if (target.classList.contains('intersect-no-queue')) {
              if (entry.isIntersecting) {
                target.removeAttribute('no-intersect');
                if (target.classList.contains('intersect-once')) observer.unobserve(target);
              } else {
                target.setAttribute('no-intersect', '');
              }
              return;
            }

            if (entry.intersectionRatio >= threshold) {
              if (!target.hasAttribute('data-animated')) {
                target.removeAttribute('no-intersect');
                target.setAttribute('data-animated', 'true');
                target.style.animationDuration = '';
                const delay = animationCounter * delayBetweenAnimations;
                animationCounter++;
                target.style.transitionDelay = `${delay}ms`;
                target.style.animationDelay = `${delay}ms`;
                if (target.classList.contains('intersect-once')) observer.unobserve(target);
              }
            } else {
              target.setAttribute('no-intersect', '');
              target.removeAttribute('data-animated');
              target.style.transitionDelay = '';
              target.style.animationDelay = '';
              target.style.animationDuration = '';
              animationCounter = 0;
            }
          });
        });
      },
      { threshold: [0, 0.25, 0.5, 0.99] }
    );

    elements.forEach((el) => {
      if (!el.hasAttribute('data-animated')) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
