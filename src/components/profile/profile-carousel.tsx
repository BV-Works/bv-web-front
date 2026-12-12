'use client';

import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProfileCard } from '@/components/profile/profile-card';
import type { Profile } from '@/types/profile';

interface ProfileCarouselProps {
  profiles: Profile[];
  basePath: string;
  labels: {
    empty: string;
    carouselLabel: string;
    scrollPrevious: string;
    scrollNext: string;
  };
}

export function ProfileCarousel({
  profiles,
  basePath,
  labels,
}: ProfileCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 12);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - 12
    );
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    checkScroll();

    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(el);

    el.addEventListener('scroll', checkScroll);

    return () => {
      resizeObserver.disconnect();
      el.removeEventListener('scroll', checkScroll);
    };
  }, [profiles]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    el.scrollBy({
      left: direction === 'left' ? -352 : 352,
      behavior: 'smooth',
    });
  };

  if (profiles.length === 0) {
    return (
      <div className="py-12 text-center text-muted-foreground" role="status">
        {labels.empty}
      </div>
    );
  }

  return (
    <div className="relative overflow-visible px-0 md:px-6">
      {canScrollLeft && (
        <Button
          variant="outline"
          size="icon"
          aria-label={labels.scrollPrevious}
          className="
          absolute
          -left-3 md:-left-6
          top-1/2
          z-20
          -translate-y-1/2
          rounded-full
          bg-background/80
          shadow-lg
          backdrop-blur
          hover:bg-background
          "
          onClick={() => scroll('left')}
        >
          <ChevronLeft className="h-7 w-7 md:h-8 md:w-8 stroke-[2.5]" />
        </Button>
      )}

      {canScrollRight && (
        <Button
          variant="outline"
          size="icon"
          aria-label={labels.scrollNext}
          className="
          absolute
          -right-3 md:-right-6
          top-1/2
          z-20
          -translate-y-1/2
          rounded-full
          bg-background/80
          shadow-lg
          backdrop-blur
          hover:bg-background
          "
          onClick={() => scroll('right')}
        >
          <ChevronRight className="h-7 w-7 md:h-8 md:w-8 stroke-[2.5]" />
        </Button>
      )}

      <div className="relative">
        {canScrollRight && (
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-6 sm:w-10 md:w-16 lg:w-24 bg-gradient-to-l from-background via-background/70 to-transparent" />
        )}

        <div
          ref={scrollRef}
          onScroll={checkScroll}
          role="region"
          aria-label={labels.carouselLabel}
          tabIndex={0}
          className="bv-carousel-track flex gap-8 overflow-x-auto pb-4 snap-x snap-proximity"
        >
          {profiles.map((profile) => (
            <div key={profile.id} className="min-w-[316px] max-w-[316px] snap-start">
              <ProfileCard profile={profile} basePath={basePath} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
