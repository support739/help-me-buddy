'use client';
import Link from 'next/link';

export default function Manufacturing() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-700 via-gray-800 to-gray-900 text-white py-20 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <Link href="/industries" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors group">
            <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Industries
          </Link>
          
          <div className="text-center">
            <div className="text-6xl mb-6">🏭</div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              Digital Solutions for <span className="text-yellow-300">Manufacturing Companies</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Modernize your manufacturing business with digital systems, B2B websites, and industry 4.0 solutions
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
                Get Free Consultation
              </a>
              <a href="#solutions" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/30">
                Explore Solutions
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Challenges Faced by Manufacturing Companies</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the digital transformation challenges in the manufacturing industry
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🌐',
                title: 'No Digital Presence',
                description: 'Potential B2B clients and distributors can\'t find your company online'
              },
              {
                icon: '📋',
                title: 'Manual Order Processing',
                description: 'Time-consuming order management and difficulty tracking B2B orders'
              },
              {
                icon: '📊',
                title: 'Inventory Management',
                description: 'Poor visibility into inventory levels, production status, and supply chain'
              },
              {
                icon: '🤝',
                title: 'Limited B2B Reach',
                description: 'Difficulty connecting with distributors, dealers, and bulk buyers'
              },
              {
                icon: '📱',
                title: 'Legacy Systems',
                description: 'Outdated systems not integrated with modern digital tools'
              },
              {
                icon: '📈',
                title: 'No Data Analytics',
                description: 'Lack of insights on production efficiency and business performance'
              }
            ].map((challenge, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="text-5xl mb-4">{challenge.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{challenge.title}</h3>
                <p className="text-gray-600">{challenge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Manufacturing Digital Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions designed specifically for manufacturing and industrial businesses
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: '🌐',
                title: 'B2B Manufacturing Website',
                features: [
                  'Professional corporate website',
                  'Product catalog with specifications',
                  'B2B inquiry and quotation system',
                  'Company profile and certifications',
                  'Manufacturing capabilities showcase',
                  'Multi-language support'
                ]
              },
              {
                icon: '🛒',
                title: 'B2B E-Commerce Portal',
                features: [
                  'Dealer/distributor login portal',
                  'Bulk order management system',
                  'Real-time inventory visibility',
                  'Custom pricing for B2B clients',
                  'Order tracking system',
                  'Invoice and payment processing'
                ]
              },
              {
                icon: '🔍',
                title: 'Industrial SEO & Marketing',
                features: [
                  'B2B SEO optimization',
                  'Industry-specific content marketing',
                  'LinkedIn B2B marketing',
                  'Trade portal listings',
                  'Email marketing campaigns',
                  'Google Ads for manufacturing'
                ]
              },
              {
                icon: '⚙️',
                title: 'Manufacturing Management System',
                features: [
                  'Production planning system',
                  'Inventory management',
                  'Supply chain tracking',
                  'Quality control management',
                  'Real-time dashboards',
                  'ERP system integration'
                ]
              }
            ].map((solution, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-200">
                <div className="text-5xl mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                <ul className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-900 via-gray-800 to-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Benefits of Digital Transformation</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how our digital solutions can transform your manufacturing business
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🌍', title: 'Global Reach', description: 'Connect with B2B clients worldwide' },
              { icon: '⚡', title: '40% Faster Processing', description: 'Automated systems speed up operations' },
              { icon: '📊', title: 'Better Efficiency', description: 'Real-time data improves decision making' },
              { icon: '💰', title: 'Increase Sales', description: 'Digital presence attracts more B2B clients' }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Modernize Your Manufacturing Business?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Get a free consultation and discover how we can help your company grow digitally
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-white text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
              Schedule Free Consultation
            </a>
            <a href="tel:+919119142242" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all border-2 border-white/30">
              Call: +91 91191 42242
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
