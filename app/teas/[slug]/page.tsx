import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BREW_STEPS,
  PRODUCTS,
  getProductBySlug,
} from "@/lib/products";
import { AddToBagButton } from "@/components/add-to-bag-button";
import { SteamMark } from "@/components/steam-mark";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Tea not found" };
  }
  return {
    title: product.name,
    description: `${product.name} (${product.styleLabel}) by Rè chá — ${product.tastingNote}`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const includedProducts = product.includesSlugs
    ? product.includesSlugs
        .map((s) => getProductBySlug(s))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
    : [];

  const otherProducts = PRODUCTS.filter((p) => p.slug !== product.slug);

  return (
    <main className="bg-[#F8F4E9] text-[#261930]">
      {/* Breadcrumb strip */}
      <div className="border-b border-[#261930]/15 bg-[#F8F4E9]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 text-xs font-medium sm:px-6 lg:px-10">
          <Link
            href="/#shop"
            className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#261930]"
          >
            <span aria-hidden="true">←</span>
            <span>Back to all teas</span>
          </Link>
          <span className="uppercase tracking-[0.14em] text-[#261930]/65">
            {product.styleLabel}
          </span>
        </div>
      </div>

      {/* Main split detail */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Packshot showcase */}
          <div className="lg:col-span-6">
            <div
              className="relative flex aspect-[4/4] w-full items-center justify-center border border-[#261930]/15 p-8 sm:p-12"
              style={{ backgroundColor: product.tileBg }}
            >
              <div
                className={
                  product.packShape === "box"
                    ? "relative h-[68%] w-[88%]"
                    : "relative h-[86%] w-[78%]"
                }
              >
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Product copy & actions */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#261930]/70">
              {product.styleLabel}
            </p>
            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 font-display text-xl font-bold text-[#261930]/90">
              {product.tastingNote}
            </p>
            <div className="my-6 h-0.5 w-14 bg-[#261930]" />
            <p className="max-w-xl text-base leading-relaxed text-[#261930]/85">
              {product.summary}
            </p>

            <ul className="mt-6 space-y-2.5 border-y border-[#261930]/15 py-5 text-sm">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <SteamMark className="mt-0.5 h-4 w-4 shrink-0 text-[#261930]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <AddToBagButton
                slug={product.slug}
                productName={product.name}
                label="Add to selection"
                className="px-7 py-3.5 text-base"
              />
              <Link
                href="/#find-your-cup"
                className="inline-flex items-center justify-center border border-[#261930] px-6 py-3.5 text-sm font-bold text-[#261930] transition-colors hover:bg-[#261930] hover:text-[#F8F4E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
              >
                Compare all three teas
              </Link>
            </div>

            <p className="mt-4 text-xs text-[#261930]/65">
              Preview catalog — pricing, package weights, and checkout appear
              once commerce settings are connected.
            </p>
          </div>
        </div>
      </section>

      {/* Included blends (for Discovery Set) or ingredient context */}
      {includedProducts.length > 0 ? (
        <section className="bg-[#261930] py-14 text-[#F8F4E9] lg:py-20">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#BEDB69]">
                Inside the box
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                All three loose-leaf blends.
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              {includedProducts.map((tea) => (
                <Link
                  key={tea.slug}
                  href={`/teas/${tea.slug}`}
                  className="group flex flex-col justify-between border border-[#F8F4E9]/15 bg-[#31213d] p-6 transition-colors hover:border-[#BEDB69] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BEDB69]"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#BEDB69]">
                      {tea.styleLabel}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold">
                      {tea.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#F8F4E9]/85">
                      {tea.tastingNote}
                    </p>
                  </div>
                  <span className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.12em] text-[#BEDB69] group-hover:underline">
                    View tea →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : (
        product.contextImage && (
          <section className="bg-[#261930] py-14 text-[#F8F4E9] lg:py-20">
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
              <div className="relative aspect-square w-full overflow-hidden lg:col-span-5">
                <Image
                  src={product.contextImage}
                  alt={product.contextImageAlt ?? product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#BEDB69]">
                  How to brew
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Scoop. Steep. Sip.
                </h2>
                <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {BREW_STEPS.map((item) => (
                    <li
                      key={item.step}
                      className="border border-[#F8F4E9]/15 bg-[#31213d] p-5"
                    >
                      <span className="font-display text-xs font-extrabold tracking-[0.16em] text-[#BEDB69]">
                        {item.step}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-extrabold">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F8F4E9]/80">
                        {item.caption}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )
      )}

      {/* Keep exploring */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            More from Rè chá
          </h2>
          <Link
            href="/#shop"
            className="text-sm font-bold underline underline-offset-4 hover:text-[#392847] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#261930]"
          >
            Back to shelf
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {otherProducts.map((item) => (
            <Link
              key={item.slug}
              href={`/teas/${item.slug}`}
              className="group flex flex-col justify-between border border-[#261930]/15 p-5 transition-colors hover:border-[#261930] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261930]"
              style={{ backgroundColor: item.tileBg }}
            >
              <div>
                <h3 className="font-display text-xl font-extrabold">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm text-[#261930]/80">
                  {item.tastingNote}
                </p>
              </div>
              <div className="relative mx-auto my-5 flex h-44 w-full items-end justify-center">
                <div
                  className={
                    item.packShape === "box"
                      ? "relative h-32 w-[85%]"
                      : "relative h-44 w-[70%]"
                  }
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 80vw, 28vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.12em] underline-offset-4 group-hover:underline">
                View details →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
