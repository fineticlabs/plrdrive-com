import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation - Dark Navy */}
      <header className="bg-brand-navy text-white py-4 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo/plr-drive-logo-reverse.svg"
                alt="PLR Drive"
                width={180}
                height={45}
                priority
              />
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/products"
                className="hover:text-brand-blue transition-colors"
              >
                Products
              </Link>
              <Link
                href="/categories"
                className="hover:text-brand-blue transition-colors"
              >
                Categories
              </Link>
              <Link
                href="/blog"
                className="hover:text-brand-blue transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/about"
                className="hover:text-brand-blue transition-colors"
              >
                About
              </Link>
            </nav>

            <Link
              href="/signup"
              className="bg-brand-blue hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section - Dark Gradient */}
      <section className="bg-gradient-to-br from-brand-navy to-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Premium PLR Content for Modern Entrepreneurs
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Ready-to-rebrand digital products that save you time. High-quality
              ebooks, templates, and courses you can sell as your own.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-brand-blue hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:shadow-lg text-lg"
              >
                Browse Products
              </Link>
              <Link
                href="/about"
                className="bg-transparent border-2 border-white hover:bg-white hover:text-brand-navy text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 text-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - White Background */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-brand-navy text-center mb-12">
            Why Choose PLR DRIVE?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-brand-blue rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-semibold text-brand-navy mb-3">
                Instant Access
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Download your PLR products immediately after purchase. No
                waiting, no delays.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-brand-blue rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">✏️</span>
              </div>
              <h3 className="text-2xl font-semibold text-brand-navy mb-3">
                Fully Editable
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Modify, rebrand, and customize all content to perfectly match
                your brand.
              </p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-brand-blue rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-2xl font-semibold text-brand-navy mb-3">
                Resell Rights
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Full PLR rights included. Sell as your own and keep 100% of the
                profit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-brand-navy">
              Featured Products
            </h2>
            <Link
              href="/products"
              className="text-brand-blue font-semibold hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <div className="group relative bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-lg hover:border-brand-blue transition-all duration-300">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-1 bg-gradient-to-r from-brand-emerald to-emerald-600 text-white text-xs font-bold uppercase rounded">
                  New
                </span>
              </div>

              <div className="w-full h-48 bg-slate-100 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">📄</span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-brand-blue font-medium uppercase">
                  Marketing
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-xs text-slate-500">PDF + DOCX</span>
              </div>

              <h3 className="text-xl font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                Social Media Content Bundle
              </h3>

              <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                50+ ready-to-use posts, templates, and graphics for Instagram,
                Facebook, and LinkedIn.
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-2xl font-bold text-brand-navy">$27</span>
                <button className="bg-brand-blue hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 2 */}
            <div className="group relative bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-lg hover:border-brand-blue transition-all duration-300">
              <div className="absolute top-3 right-3">
                <span className="px-2 py-1 bg-gradient-to-r from-brand-amber to-amber-600 text-white text-xs font-bold uppercase rounded">
                  Bestseller
                </span>
              </div>

              <div className="w-full h-48 bg-slate-100 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">📊</span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-brand-blue font-medium uppercase">
                  Business
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-xs text-slate-500">XLSX + PDF</span>
              </div>

              <h3 className="text-xl font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                Business Plan Templates
              </h3>

              <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                Professional templates with financial projections, market
                analysis, and executive summaries.
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-2xl font-bold text-brand-navy">$47</span>
                <button className="bg-brand-blue hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm">
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Product Card 3 */}
            <div className="group relative bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-lg hover:border-brand-blue transition-all duration-300">
              <div className="w-full h-48 bg-slate-100 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-6xl">💪</span>
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-brand-blue font-medium uppercase">
                  Health
                </span>
                <span className="text-slate-400">•</span>
                <span className="text-xs text-slate-500">PDF + Video</span>
              </div>

              <h3 className="text-xl font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                Fitness Guide Collection
              </h3>

              <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                Complete workout plans, nutrition guides, and meal prep
                templates for your audience.
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-2xl font-bold text-brand-navy">$37</span>
                <button className="bg-brand-blue hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-brand-navy text-center mb-12">
            Browse by Category
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Link
              href="/categories/business"
              className="group bg-white border-2 border-slate-100 rounded-xl p-6 hover:border-brand-blue hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">💼</span>
              </div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                Business
              </h3>
              <p className="text-sm text-slate-500">45 products</p>
            </Link>

            <Link
              href="/categories/health"
              className="group bg-white border-2 border-slate-100 rounded-xl p-6 hover:border-brand-blue hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">💪</span>
              </div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                Health
              </h3>
              <p className="text-sm text-slate-500">32 products</p>
            </Link>

            <Link
              href="/categories/self-development"
              className="group bg-white border-2 border-slate-100 rounded-xl p-6 hover:border-brand-blue hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🧠</span>
              </div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                Self-Dev
              </h3>
              <p className="text-sm text-slate-500">28 products</p>
            </Link>

            <Link
              href="/categories/finance"
              className="group bg-white border-2 border-slate-100 rounded-xl p-6 hover:border-brand-blue hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl">💵</span>
              </div>
              <h3 className="text-xl font-semibold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                Finance
              </h3>
              <p className="text-sm text-slate-500">21 products</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-brand-navy text-center mb-12">
            What Our Customers Say
          </h2>

          <div className="bg-white border-2 border-slate-100 rounded-xl p-8 shadow-sm">
            <div className="text-5xl text-brand-emerald mb-4">"</div>

            <div className="flex gap-1 mb-4">
              <span className="text-brand-amber">⭐</span>
              <span className="text-brand-amber">⭐</span>
              <span className="text-brand-amber">⭐</span>
              <span className="text-brand-amber">⭐</span>
              <span className="text-brand-amber">⭐</span>
            </div>

            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              The quality of these PLR products is outstanding. I&apos;ve been
              able to launch my info product business in weeks instead of
              months. The templates are professional and easy to customize.
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold text-xl">
                S
              </div>
              <div>
                <p className="font-semibold text-brand-navy">Sarah Johnson</p>
                <p className="text-sm text-slate-500">Digital Entrepreneur</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-brand-navy to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of entrepreneurs using our PLR products to build
            their businesses.
          </p>
          <Link
            href="/products"
            className="inline-block bg-brand-blue hover:bg-blue-600 text-white font-bold px-10 py-4 rounded-lg transition-all duration-200 hover:shadow-xl text-lg"
          >
            Browse All Products
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-navy text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Logo & Description */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/images/logo/plr-drive-logo-reverse.svg"
                  alt="PLR Drive"
                  width={150}
                  height={38}
                />
              </div>
              <p className="text-slate-400 leading-relaxed">
                Premium PLR content for modern entrepreneurs. Quality products
                you can rebrand and resell.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link
                    href="/products"
                    className="hover:text-brand-blue transition-colors"
                  >
                    Products
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categories"
                    className="hover:text-brand-blue transition-colors"
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-brand-blue transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-brand-blue transition-colors"
                  >
                    About Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-brand-blue transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="hover:text-brand-blue transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link
                    href="/licensing"
                    className="hover:text-brand-blue transition-colors"
                  >
                    Licensing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/refunds"
                    className="hover:text-brand-blue transition-colors"
                  >
                    Refunds
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} PLR DRIVE. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link
                href="/privacy"
                className="text-slate-400 hover:text-brand-blue transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-slate-400 hover:text-brand-blue transition-colors text-sm"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
