// PLR DRIVE - Card Components
// Modern card designs for products, features, and content

import React from 'react';

// Product Card - For PLR product listings
export function ProductCard({ 
  title, 
  description, 
  price, 
  imageUrl, 
  category,
  format,
  isNew = false,
  isBestseller = false,
  onAddToCart,
  onViewDetails
}) {
  return (
    <div className="group relative bg-white border border-brand-navy-200 rounded-card p-5 shadow-card hover:shadow-card-hover hover:border-brand-blue transition-all duration-300">
      {/* Badges */}
      <div className="absolute top-3 right-3 flex gap-2">
        {isNew && (
          <span className="px-2 py-1 bg-gradient-to-r from-brand-emerald to-brand-emerald-600 text-white text-caption font-bold uppercase rounded-badge">
            New
          </span>
        )}
        {isBestseller && (
          <span className="px-2 py-1 bg-gradient-to-r from-brand-amber to-brand-amber-600 text-white text-caption font-bold uppercase rounded-badge">
            Bestseller
          </span>
        )}
      </div>

      {/* Image */}
      <div className="relative w-full h-48 mb-4 rounded-input overflow-hidden bg-brand-navy-100">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-brand-navy-400 text-4xl">📄</span>
          </div>
        )}
      </div>

      {/* Category & Format */}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-caption text-brand-blue font-medium uppercase">{category}</span>
        <span className="text-brand-navy-400">•</span>
        <span className="text-caption text-brand-navy-500">{format}</span>
      </div>

      {/* Title */}
      <h3 className="text-h4 text-brand-navy mb-2 line-clamp-2 group-hover:text-brand-blue transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-body-sm text-brand-navy-600 mb-4 line-clamp-3">
        {description}
      </p>

      {/* Price & Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-brand-navy-100">
        <span className="text-h3 text-brand-navy font-bold">${price}</span>
        <div className="flex gap-2">
          <button 
            onClick={onViewDetails}
            className="px-4 py-2 text-brand-blue font-medium text-sm hover:bg-brand-blue-50 rounded-button transition-colors"
          >
            Details
          </button>
          <button 
            onClick={onAddToCart}
            className="px-4 py-2 bg-brand-blue text-white font-semibold text-sm rounded-button hover:bg-brand-blue-600 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

// Feature Card - For homepage features
export function FeatureCard({ icon, title, description }) {
  return (
    <div className="relative bg-gradient-to-br from-brand-navy-50 to-brand-navy-100 rounded-card p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
      {/* Icon */}
      <div className="w-14 h-14 mb-4 bg-brand-blue rounded-xl flex items-center justify-center">
        <span className="text-2xl">{icon}</span>
      </div>

      {/* Content */}
      <h3 className="text-h3 text-brand-navy mb-3">{title}</h3>
      <p className="text-body text-brand-navy-600 leading-relaxed">{description}</p>
    </div>
  );
}

// Testimonial Card - For social proof
export function TestimonialCard({ quote, author, role, avatarUrl, rating = 5 }) {
  return (
    <div className="bg-white border-2 border-brand-navy-100 rounded-card p-6 shadow-card">
      {/* Quote Mark */}
      <div className="text-4xl text-brand-emerald mb-3">"</div>

      {/* Rating */}
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'text-brand-amber' : 'text-brand-navy-200'}>
            ⭐
          </span>
        ))}
      </div>

      {/* Quote */}
      <p className="text-body text-brand-navy-700 mb-6 leading-relaxed">
        {quote}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        {avatarUrl ? (
          <img 
            src={avatarUrl} 
            alt={author}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold">
            {author.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold text-brand-navy">{author}</p>
          <p className="text-body-sm text-brand-navy-500">{role}</p>
        </div>
      </div>
    </div>
  );
}

// Category Card - For category navigation
export function CategoryCard({ icon, title, productCount, href }) {
  return (
    <a 
      href={href}
      className="block group bg-white border-2 border-brand-navy-100 rounded-card p-6 hover:border-brand-blue hover:shadow-card-hover transition-all duration-300"
    >
      {/* Icon */}
      <div className="w-16 h-16 mb-4 bg-gradient-to-br from-brand-blue to-brand-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
        <span className="text-3xl">{icon}</span>
      </div>

      {/* Content */}
      <h3 className="text-h3 text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
        {title}
      </h3>
      <p className="text-body-sm text-brand-navy-500">
        {productCount} products
      </p>
    </a>
  );
}

// Usage Examples
export function CardExamples() {
  return (
    <div className="space-y-12 p-8 bg-brand-navy-50">
      <h2 className="text-h1 text-brand-navy">PLR DRIVE Cards</h2>

      {/* Product Card Example */}
      <div className="max-w-sm">
        <ProductCard
          title="Social Media Content Bundle"
          description="50+ ready-to-use social media posts, templates, and graphics for Instagram, Facebook, and LinkedIn."
          price={27}
          category="Marketing"
          format="ZIP + PDF"
          isNew={true}
          isBestseller={false}
          onAddToCart={() => console.log('Add to cart')}
          onViewDetails={() => console.log('View details')}
        />
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FeatureCard
          icon="⚡"
          title="Instant Access"
          description="Download your PLR products immediately after purchase. No waiting."
        />
        <FeatureCard
          icon="✏️"
          title="Fully Editable"
          description="Modify, rebrand, and customize all content to match your brand."
        />
        <FeatureCard
          icon="💰"
          title="Resell Rights"
          description="Full PLR rights included. Sell as your own and keep 100% profit."
        />
      </div>

      {/* Testimonial Card */}
      <div className="max-w-lg">
        <TestimonialCard
          quote="The quality of these PLR products is outstanding. I've been able to launch my info product business in weeks instead of months."
          author="Sarah Johnson"
          role="Digital Entrepreneur"
          rating={5}
        />
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <CategoryCard
          icon="💼"
          title="Business"
          productCount={45}
          href="/category/business"
        />
        <CategoryCard
          icon="💪"
          title="Health"
          productCount={32}
          href="/category/health"
        />
        <CategoryCard
          icon="🧠"
          title="Self-Dev"
          productCount={28}
          href="/category/self-development"
        />
        <CategoryCard
          icon="💵"
          title="Finance"
          productCount={21}
          href="/category/finance"
        />
      </div>
    </div>
  );
}
