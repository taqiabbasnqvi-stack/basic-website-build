import { CircularGallery } from "@/components/ui/circular-gallery";

const images = [1, 2, 3, 4, 5, 6].map((n) => `/portfolio/work-${n}.png`);

export function HomePortfolio() {
  return (
    <section id="work" className="overflow-x-clip px-6 pt-20 text-center">
      <p className="text-xs uppercase tracking-widest text-cyan-400">Portfolio</p>
      <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Websites we have built
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-pretty text-white/60">
        Hover a card to preview the site. Every project is designed mobile-first and built to bring in inquiries.
      </p>
      <div className="relative mx-auto mt-6 h-[640px] w-full max-w-6xl">
        <CircularGallery
          className="overflow-visible bg-transparent"
          images={images}
          count={60}
          radius={380}
          itemWidth={60}
          itemHeight={80}
        />
      </div>
    </section>
  );
}
