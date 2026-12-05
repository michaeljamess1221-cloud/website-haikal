import {ArrowRight} from 'lucide-react';
import {HERO_BANNER_IMAGE} from '../data/products';
import {SafeImage} from './SafeImage';

interface HomeViewProps {
  onGoToProducts: () => void;
}

export function HomeView({onGoToProducts}: HomeViewProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-8 py-10 sm:py-16 page-enter">
      {/* 2-Column Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center items-start">
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-neutral-950 leading-[1.12] max-w-xl"
            style={{textWrap: 'balance'}}
          >
            SELAMAT DATANG DI TOKO SEPATU JAMES
          </h1>
          <p className="mt-5 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-lg">
            Temukan berbagai pilihan sepatu berkualitas untuk gaya dan kebutuhan
            Anda.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onGoToProducts}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-neutral-950 text-white font-display text-sm font-semibold tracking-wide rounded-lg hover:bg-neutral-800 active:scale-[0.99] transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <span>LIHAT PRODUK</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] rounded-lg border border-neutral-200 overflow-hidden bg-neutral-100">
            <SafeImage
              src={HERO_BANNER_IMAGE}
              alt="Koleksi sepatu modern Toko Sepatu James"
              fallbackLabel="Banner Sepatu Toko Sepatu James"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Tentang Toko Info Box */}
      <div className="mt-12 sm:mt-16 bg-white border border-neutral-200 rounded-lg p-6 sm:p-8">
        <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-neutral-950">
          TENTANG TOKO
        </h2>
        <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed max-w-4xl">
          Kami menyediakan berbagai pilihan sepatu berkualitas dengan desain
          modern dan nyaman dipakai. Kepuasan pelanggan adalah prioritas kami
          dalam memberikan produk terbaik.
        </p>
      </div>
    </section>
  );
}
