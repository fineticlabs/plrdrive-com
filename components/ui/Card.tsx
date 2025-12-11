import Image from "next/image";
import Link from "next/link";

// Product Card
interface ProductCardProps {
  title: string;
  description: string;
  price: number;
  imageUrl?: string;
  category: string;
  format: string;
  isNew?: boolean;
  isBestseller?: boolean;
  href: string;
  onAddToCart?: () => void;
}

export function ProductCard({
  title,
  description,
  price,
  imageUrl,
  category,
  format,
  isNew = false,
  isBestseller = false,
  href,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="group relative bg-white border border-navy-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-brand-blue transition-all duration-300">
      {/* Badges */}
      <div className="absolute top-3 right-3 flex gap-2">
        {isNew && (
          <span className="px-2 py-1 bg-gradient-to-r from-brand-emerald to-emerald-600 text-white text-xs font-bold uppercase rounded">
            New
          </span>
        )}
        {isBestseller && (
          <span className="px-2 py-1 bg-gradient-to-r from-brand-amber to-amber-600 text-white text-xs font-bold uppercase rounded">
            Bestseller
          </span>
        )}
      </div>

      {/* Image */}
      <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden bg-navy-100">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-navy-400 text-4xl">📄</span>
          </div>
        )}
      </div>

      {/* Category & Format */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs text-brand-blue font-medium uppercase">
          {category}
        </span>
        <span className="text-navy-400">•</span>
        <span className="text-xs text-navy-500">{format}</span>
      </div>

      {/* Title */}
      <Link href={href}>
        <h3 className="text-lg font-semibold text-brand-navy mb-2 line-clamp-2 group-hover:text-brand-blue transition-colors">
          {title}
        </h3>
      </Link>

      {/* Description */}
      <p className="text-sm text-navy-600 mb-4 line-clamp-3">{description}</p>

      {/* Price & Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-navy-100">
        <span className="text-xl font-bold text-brand-navy">${price}</span>
        <div className="flex gap-2">
          <Link
            href={href}
            className="px-4 py-2 text-brand-blue font-medium text-sm hover:bg-blue-50 rounded-lg transition-colors"
          >
            Details
          </Link>
          <button
            onClick={onAddToCart}
            className="px-4 py-2 bg-brand-blue text-white font-semibold text-sm rounded-lg hover:bg-blue-600 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Feature Card
interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="relative bg-gradient-to-br from-navy-50 to-navy-100 rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="w-14 h-14 mb-4 bg-brand-blue rounded-xl flex items-center justify-center">
        <span className="text-2xl">{icon}</span>
      </div>
      <h3 className="text-xl font-semibold text-brand-navy mb-3">{title}</h3>
      <p className="text-navy-600 leading-relaxed">{description}</p>
    </div>
  );
}

// Testimonial Card
interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  avatarUrl?: string;
  rating?: number;
}

export function TestimonialCard({
  quote,
  author,
  role,
  avatarUrl,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div className="bg-white border-2 border-navy-100 rounded-xl p-6 shadow-sm">
      <div className="text-4xl text-brand-emerald mb-3">"</div>

      {/* Rating */}
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={i < rating ? "text-brand-amber" : "text-navy-200"}
          >
            ⭐
          </span>
        ))}
      </div>

      <p className="text-navy-700 mb-6 leading-relaxed">{quote}</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        {avatarUrl ? (
          <Image
            src={avatarUrl}
            alt={author}
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold">
            {author.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold text-brand-navy">{author}</p>
          <p className="text-sm text-navy-500">{role}</p>
        </div>
      </div>
    </div>
  );
}

// Category Card
interface CategoryCardProps {
  icon: string;
  title: string;
  productCount: number;
  href: string;
}

export function CategoryCard({
  icon,
  title,
  productCount,
  href,
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className="block group bg-white border-2 border-navy-100 rounded-xl p-6 hover:border-brand-blue hover:shadow-md transition-all duration-300"
    >
      <div className="w-16 h-16 mb-4 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="text-lg font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
        {title}
      </h3>
      <p className="text-sm text-navy-500">{productCount} products</p>
    </Link>
  );
}

export type {
  ProductCardProps,
  FeatureCardProps,
  TestimonialCardProps,
  CategoryCardProps,
};
