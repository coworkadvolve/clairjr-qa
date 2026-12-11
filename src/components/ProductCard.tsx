import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { routes } from '@/lib/routes';

interface ProductCardProps {
  name: string;
  shortDescription: string;
  imageUrl: string;
  category: string;
  slug: string;
  href?: string;
  onRequestQuote?: () => void;
}

export function ProductCard({
  name,
  shortDescription,
  imageUrl,
  category,
  slug,
  href,
  onRequestQuote,
}: ProductCardProps) {
  const link = href ?? routes.product(slug);
  return (
    <div className="group bg-white border border-neutral-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col min-w-0">
      <Link href={link} className="block aspect-square bg-white overflow-hidden" aria-label={name}>
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-contain p-3 sm:p-6 md:p-8 group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-3 sm:p-5 md:p-6 flex flex-col flex-grow">
        <div className="self-start max-w-full px-2 sm:px-3 py-0.5 sm:py-1 bg-brand-orange/10 border border-brand-orange/20 rounded-full mb-2 sm:mb-3">
          <span className="block truncate text-[10px] sm:text-xs font-semibold text-brand-orange uppercase tracking-wide sm:tracking-wider">
            {category}
          </span>
        </div>
        <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3 text-neutral-900 leading-snug line-clamp-2">
          <Link href={link} className="hover:text-brand-orange transition-colors">
            {name}
          </Link>
        </h3>
        <p className="hidden sm:block text-neutral-600 mb-4 line-clamp-2">
          {shortDescription}
        </p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mt-auto pt-1 sm:pt-2">
          <Link
            href={link}
            className="inline-flex items-center gap-1 sm:gap-2 text-sm sm:text-base text-brand-orange font-medium hover:gap-3 transition-all duration-200"
          >
            View Details
            <ArrowRight size={16} />
          </Link>
          {onRequestQuote && (
            <button
              onClick={onRequestQuote}
              className="w-full sm:w-auto sm:ml-auto px-3 sm:px-4 py-2 bg-brand-orange text-white text-sm font-medium rounded hover:bg-brand-orange-dark transition-colors"
            >
              Get Quote
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
