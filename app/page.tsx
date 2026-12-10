import Image from "next/image";
import Link from "next/link";
import { INGREDIENTS, TASTING_GUIDE_TEAS } from "@/lib/products";
import { HeroJumpBar } from "@/components/hero-jump-bar";
import { ProductShelf } from "@/components/product-shelf";
import { BrewGallery } from "@/components/brew-gallery";
import { FaqAccordion } from "@/components/faq-accordion";
import { SteamMark } from "@/components/steam-mark";

export default function HomePage() {
  return (
    <main>
      {/* 1. Asymmetric split hero: ~5/12 ivory text left, ~7/12 edge-to-edge photo right */}
      <section aria-labelledby="hero-heading" className="bg-[#F8F4E9] text-[#261930]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          {/* Editorial left panel */}
          <div className="flex flex-col justify-between px-4 py-10 sm:px-6 sm:py-12 lg:col-span-5 lg:px-10 lg:py-16">
            <div>
              <div className="mb-6 flex items-center gap-2.5">
                <SteamMark className="h-5 w-5 text-[#261930]" />
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#261930]/75">
                  Modern loose-leaf tea
                </span>
              </div>

              <h1
                id="hero-heading"
                className="font-display text-[clamp(2.35rem,8vw,3.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-[#261930] lg:text-[clamp(2.45rem,4.1vw,4.05rem)]"
              >
                <span className="block lg:whitespace-nowrap">GOOD LEAVES.</span>
                <span className="block lg:whitespace-nowrap">BIG FLAVOR.</span>
              </h1>

              <p className="mt-6 max-w-md text-base leading-relaxed text-[#261930]/85 sm:text-lg">
                Three loose-leaf blends, from floral green tea to warming
                ginger.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#shop"
                  className="inline-flex items-center justify-center bg-[#261930] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.1em] text-[#F8F4E9] transition-colors hover:bg-[#392847] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
                >
                  Shop the teas
                </a>
                <a
                  href="#find-your-cup"
                  className="inline-flex items-center justify-center border-b-2 border-[#261930] py-1 text-sm font-bold uppercase tracking-[0.1em] text-[#261930] transition-colors hover:border-[#392847] hover:text-[#392847] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#261930]"
                >
                  Find your cup
                </a>
              </div>
            </div>

            <div className="mt-10 hidden border-t border-[#261930]/20 pt-4 text-xs font-medium uppercase tracking-[0.14em] text-[#261930]/65 lg:flex lg:items-center lg:justify-between">
              <span>Jasmine Green · Roasted Oolong · Ginger Lemongrass</span>
            </div>
          </div>

          {/* Edge-to-edge hero photograph: 3:2 on mobile, >= 5:4 on desktop */}
          <div className="relative aspect-[3/2] w-full bg-[#261930] lg:col-span-7 lg:aspect-auto lg:min-h-[540px] lg:h-full">
            <Image
              src="/re-cha/home/tea-hero.webp"
              alt="Rè chá Jasmine Green, Roasted Oolong, and Ginger Lemongrass pouches staged beside a clear glass cup of tea, jasmine blossoms, ginger root, and lemongrass"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Slim plum strip with three jumps */}
      <HeroJumpBar />

      {/* 2. Four-product shelf */}
      <ProductShelf />

      {/* 3. Ingredient gallery (deep plum, cream text) */}
      <section
        id="ingredients"
        aria-labelledby="ingredients-heading"
        className="scroll-mt-24 bg-[#261930] py-16 text-[#F8F4E9] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#BEDB69]">
              Inside every pouch
            </p>
            <h2
              id="ingredients-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Start with the leaf.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#F8F4E9]/80">
              Whole leaves, real blossoms, and cut botanicals—kept intact so
              every steep opens with clear aroma and honest flavor.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {INGREDIENTS.map((ingredient) => (
              <figure key={ingredient.id} className="flex flex-col">
                <div className="relative aspect-square w-full overflow-hidden border border-[#F8F4E9]/15 bg-[#31213d]">
                  <Image
                    src={ingredient.image}
                    alt={ingredient.alt}
                    fill
                    sizes="(max-width: 1023px) 48vw, 23vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3">
                  <h3 className="font-display text-base font-extrabold tracking-tight text-[#F8F4E9] sm:text-lg">
                    {ingredient.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#F8F4E9]/80 sm:text-sm">
                    {ingredient.note}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Discovery Set promotion (warm-ivory offset feature, photo left, copy right) */}
      <section
        id="discovery-set"
        aria-labelledby="discovery-heading"
        className="scroll-mt-24 bg-[#F8F4E9] py-16 text-[#261930] lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="relative aspect-[3/2] w-full overflow-hidden border border-[#261930]/15 bg-[#261930] lg:col-span-7">
            <Image
              src="/re-cha/home/discovery-lifestyle.webp"
              alt="Opened Rè chá Discovery Set box holding Jasmine Green, Roasted Oolong, and Ginger Lemongrass pouches beside a freshly brewed glass cup of tea"
              fill
              sizes="(max-width: 1023px) 100vw, 56vw"
              className="object-cover object-center"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#261930]/70">
              Discovery Set
            </p>
            <h2
              id="discovery-heading"
              className="mt-2 font-display text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-4xl lg:text-5xl"
            >
              Three teas. One good starting point.
            </h2>
            <div className="my-5 h-0.5 w-14 bg-[#261930]" />
            <p className="text-base leading-relaxed text-[#261930]/85">
              Not sure whether you reach for floral green tea, toasted oolong,
              or warming ginger? The Discovery Set packs all three loose-leaf
              blends together so you can taste the full Rè chá range at your own
              pace.
            </p>
            <div className="mt-7">
              <Link
                href="/teas/discovery-set"
                className="inline-flex items-center justify-center bg-[#261930] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.1em] text-[#F8F4E9] transition-colors hover:bg-[#392847] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
              >
                Explore the Discovery Set
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Brewing gallery ("Scoop. Steep. Sip.") */}
      <BrewGallery />

      {/* 6. Tasting guide ("Find your cup." — quieter plum section) */}
      <section
        id="find-your-cup"
        aria-labelledby="tasting-guide-heading"
        className="scroll-mt-24 bg-[#261930] py-16 text-[#F8F4E9] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#BEDB69]">
              Tasting guide
            </p>
            <h2
              id="tasting-guide-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
            >
              Find your cup.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F8F4E9]/80 sm:text-base">
              Compare our three loose-leaf blends side by side by style and
              tasting profile.
            </p>
          </div>

          {/* Desktop & tablet accessible table */}
          <div className="mt-10 hidden md:block">
            <table className="w-full border-collapse border border-[#F8F4E9]/20 text-left">
              <caption className="sr-only">
                Comparison of Jasmine Green, Roasted Oolong, and Ginger
                Lemongrass by style, tasting notes, and product page link.
              </caption>
              <thead>
                <tr className="border-b border-[#F8F4E9]/20 bg-[#31213d]">
                  <th
                    scope="col"
                    className="w-44 p-5 text-xs font-bold uppercase tracking-[0.14em] text-[#BEDB69]"
                  >
                    Blend
                  </th>
                  {TASTING_GUIDE_TEAS.map((tea) => (
                    <th
                      key={tea.slug}
                      scope="col"
                      className="border-l border-[#F8F4E9]/15 p-5 font-display text-xl font-extrabold text-[#F8F4E9]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span
                          className="inline-block h-3 w-3 shrink-0"
                          style={{ backgroundColor: tea.accentColor }}
                          aria-hidden="true"
                        />
                        {tea.name}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8F4E9]/15 text-sm">
                <tr>
                  <th
                    scope="row"
                    className="bg-[#2c1d37] p-5 text-xs font-bold uppercase tracking-[0.14em] text-[#F8F4E9]/75"
                  >
                    Style
                  </th>
                  {TASTING_GUIDE_TEAS.map((tea) => (
                    <td
                      key={tea.slug}
                      className="border-l border-[#F8F4E9]/15 p-5 font-medium text-[#F8F4E9]"
                    >
                      {tea.styleLabel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="bg-[#2c1d37] p-5 text-xs font-bold uppercase tracking-[0.14em] text-[#F8F4E9]/75"
                  >
                    Tasting notes
                  </th>
                  {TASTING_GUIDE_TEAS.map((tea) => (
                    <td
                      key={tea.slug}
                      className="border-l border-[#F8F4E9]/15 p-5 leading-relaxed text-[#F8F4E9]/90"
                    >
                      {tea.tastingNote}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="bg-[#2c1d37] p-5 text-xs font-bold uppercase tracking-[0.14em] text-[#F8F4E9]/75"
                  >
                    Explore
                  </th>
                  {TASTING_GUIDE_TEAS.map((tea) => (
                    <td
                      key={tea.slug}
                      className="border-l border-[#F8F4E9]/15 p-5"
                    >
                      <Link
                        href={`/teas/${tea.slug}`}
                        className="inline-flex items-center justify-center bg-[#BEDB69] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#261930] transition-colors hover:bg-[#d1e78d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BEDB69]"
                      >
                        View tea
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile stacked comparison cards in logical reading order */}
          <div className="mt-8 grid grid-cols-1 gap-3 md:hidden">
            {TASTING_GUIDE_TEAS.map((tea) => (
              <div
                key={tea.slug}
                className="border border-[#F8F4E9]/20 bg-[#31213d] p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="inline-block h-3 w-3 shrink-0"
                    style={{ backgroundColor: tea.accentColor }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-extrabold text-[#F8F4E9]">
                    {tea.name}
                  </h3>
                </div>
                <dl className="mt-4 divide-y divide-[#F8F4E9]/15 border-y border-[#F8F4E9]/15 text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-2.5">
                    <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#F8F4E9]/70">
                      Style
                    </dt>
                    <dd className="text-right font-medium text-[#F8F4E9]">
                      {tea.styleLabel}
                    </dd>
                  </div>
                  <div className="py-2.5">
                    <dt className="text-xs font-bold uppercase tracking-[0.12em] text-[#F8F4E9]/70">
                      Tasting notes
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[#F8F4E9]/90">
                      {tea.tastingNote}
                    </dd>
                  </div>
                </dl>
                <div className="mt-4">
                  <Link
                    href={`/teas/${tea.slug}`}
                    className="inline-flex w-full items-center justify-center bg-[#BEDB69] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#261930] transition-colors hover:bg-[#d1e78d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BEDB69]"
                  >
                    View tea
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Brand story ("For the daily cup.") — wider asymmetric tasting spread */}
      <section
        id="our-approach"
        aria-labelledby="story-heading"
        className="scroll-mt-24 bg-[#F8F4E9] py-16 text-[#261930] lg:py-24"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="order-2 lg:order-1 lg:col-span-4">
            <div className="flex items-center gap-2">
              <SteamMark className="h-5 w-5 text-[#261930]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#261930]/70">
                Our approach
              </span>
            </div>
            <h2
              id="story-heading"
              className="mt-2 font-display text-3xl font-extrabold leading-[1.04] tracking-tight sm:text-4xl lg:text-5xl"
            >
              For the daily cup.
            </h2>
            <div className="my-5 h-0.5 w-14 bg-[#261930]" />
            <p className="text-base leading-relaxed text-[#261930]/85">
              Rè chá started with a simple habit: making loose-leaf tea feel
              easy enough for an ordinary weekday. No fussy ceremony required—just
              good leaves, clear flavor profiles, and three dependable blends you
              actually want to reach for morning through evening.
            </p>
          </div>

          <div className="order-1 relative aspect-[3/2] w-full overflow-hidden border border-[#261930]/15 bg-[#EFE9DA] lg:order-2 lg:col-span-8">
            <Image
              src="/re-cha/home/tea-tasting.webp"
              alt="Hands inspecting three ceramic dishes of loose-leaf tea beside a porcelain gaiwan and a glass cup of brewed tea on a sunlit table"
              fill
              sizes="(max-width: 1023px) 100vw, 64vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Practical FAQ section */}
      <section
        aria-labelledby="faq-heading"
        className="border-t border-[#261930]/15 bg-[#F3EDE0] py-16 text-[#261930] lg:py-20"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#261930]/70">
              Common questions
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Good to know.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#261930]/80">
              Straightforward answers on loose-leaf format, our sampler box, and
              keeping your tea fresh.
            </p>
          </div>

          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>
    </main>
  );
}
