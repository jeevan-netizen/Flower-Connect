import { Link } from "react-router-dom";
import { AnimatedList } from "@/motion/AnimatedList";
import { FOCUS_RING_DARK } from "@/motion/pressable";
import { FeatureRow } from "@/features/home/components/FeatureRow";
import { HeroBackdrop } from "@/features/home/components/HeroBackdrop";
import { HeroFloatingCards } from "@/features/home/components/HeroFloatingCards";
import { HeroSearch } from "@/features/home/components/HeroSearch";
import { MapPinIcon } from "@/features/home/components/icons";
import { BotanicalHero } from "@/shared/ui/Botanical";

/**
 * Text for a reader who never sees the illustration. The bouquet is decoration,
 * so it carries no accessible name of its own; this is the sentence that carries
 * its meaning instead, which is why it is on the page rather than in an `alt`.
 */
const BOUQUET_DESCRIPTION =
  "A hand-tied bouquet of rose, blush and gold flowers with green foliage, arranged in a fluted cream ceramic vase.";

/**
 * Secondary account entry points: a compact underlined label with its own
 * one-line explanation beneath it, so the three routes read as one quiet list
 * rather than three competing calls to action.
 */
const SECONDARY_LINK =
  `inline-flex w-fit items-center gap-1.5 border-b border-bolder-line pb-0.5 text-[14px] font-medium text-bolder-text transition-colors duration-micro ease-standard hover:border-bolder-text hover:text-bolder-rose-strong ${FOCUS_RING_DARK}`;

/**
 * The public landing page.
 *
 * The hero is a two-column editorial composition: the copy and delivery picker
 * sit on the left, while the floral still life occupies the right half and is
 * feathered into the page canvas rather than framed as a card. Below the two
 * columns the same layout stacks text-first, so the heading, delivery picker and
 * account entry points remain readable before the decorative bouquet.
 */
export function HomePage() {
  return (
    <div className="relative isolate overflow-hidden bg-bolder-bg font-body text-bolder-text">
      <HeroBackdrop />

      <div className="relative mx-auto w-full max-w-landing px-5 sm:px-8 lg:px-14">
        <section aria-labelledby="landing-heading" className="relative">
          <div className="grid items-center gap-10 py-10 sm:gap-12 lg:min-h-[680px] lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:gap-0 lg:py-0">
            {/*
              Entry order: badge, heading, supporting copy, search, account
              entry points — `AnimatedList` schedules its children one stagger
              interval apart using the shared variants, so this is the same motion
              the rest of the app already runs and it collapses to nothing under
              `prefers-reduced-motion`.
            */}
            <AnimatedList className="relative z-10 flex min-w-0 flex-col gap-6 py-2 lg:max-w-[540px] lg:py-16">
              <span className="inline-flex w-fit items-center gap-2 rounded-pill border border-bolder-line-pill bg-white px-4 py-2 text-[13px] font-medium text-bolder-muted shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                <MapPinIcon className="h-4 w-4 text-bolder-rose-strong" />
                Local florists near you
              </span>

              <h1
                id="landing-heading"
                className="font-display text-[46px] font-medium leading-[0.96] tracking-[-0.025em] text-bolder-text sm:text-[58px] lg:text-[68px]"
              >
                <span className="block">Flowers,</span>{" "}
                <span className="block italic text-bolder-rose">beautifully</span>{" "}
                <span className="block">delivered.</span>
              </h1>

              <p className="max-w-[440px] text-[16px] leading-[1.7] text-bolder-muted">
                Discover independent florists in your neighbourhood and send something meaningful,
                today or on the day that matters.
              </p>

              <HeroSearch />

              <div className="flex flex-col gap-4 pt-1">
                <div className="flex flex-col gap-1">
                  <Link className={SECONDARY_LINK} to="/vendor/register">
                    Become a Florist
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <p className="text-[13px] leading-snug text-bolder-muted">
                    Selling flowers? Open your shop in minutes.
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  <Link
                    className={SECONDARY_LINK}
                    to="/login"
                    state={{ from: "/farmer", farmerEntry: true }}
                  >
                    Farmer sign-in
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <p className="text-[13px] leading-snug text-bolder-muted">
                    Supplying florists? Track your deposits and collections.
                  </p>
                </div>

                <div className="flex flex-col gap-1">
                  <Link className={SECONDARY_LINK} to="/farmer/register">
                    Register as a Farmer
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <p className="text-[13px] leading-snug text-bolder-muted">
                    Growing flowers? Join the network and sell to local florists.
                  </p>
                </div>
              </div>
            </AnimatedList>

            {/*
              The right half is the bouquet's; the column bleeds past the
              container's right padding so the photograph reaches the page edge
              instead of leaving a gutter that would read as a frame.
            */}
            <div className="relative min-w-0 lg:-mt-6 lg:mb-[-24px] lg:flex lg:min-h-[700px] lg:items-center xl:-mr-14">
              <div className="relative mx-auto w-full max-w-[560px] sm:max-w-[620px] lg:ml-auto lg:mr-0 lg:max-w-[700px]">
                <BotanicalHero className="fc-slide-up-in" />
                <HeroFloatingCards />

                <p className="sr-only">{BOUQUET_DESCRIPTION}</p>
              </div>
            </div>
          </div>
        </section>

        <FeatureRow />
      </div>
    </div>
  );
}
