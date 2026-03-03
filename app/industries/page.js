'use client';
import Link from 'next/link';

export default function Industries() {
  const industries = [
    {
      title: 'Clinics & Labs',
      icon: '🏥',
      description: 'Digital healthcare solutions for medical practices, diagnostic centers, and healthcare providers',
      link: '/industries/clinics-labs',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Restaurants',
      icon: '🍽️',
      description: 'Online ordering, digital menus, and marketing solutions for restaurants and food businesses',
      link: '/industries/restaurants',
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Salons & Spas',
      icon: '💇',
      description: 'Online booking, gallery websites, and marketing solutions for beauty and wellness businesses',
      link: '/industries/salons-spas',
      color: 'from-pink-500 to-purple-600'
    },
    {
      title: 'Coaching Institutes',
      icon: '📚',
      description: 'Learning management systems, student portals, and digital solutions for education centers',
      link: '/industries/coaching-institutes',
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Manufacturing',
      icon: '🏭',
      description: 'B2B websites, ERP systems, and digital transformation solutions for manufacturing companies',
      link: '/industries/manufacturing',
      color: 'from-gray-600 to-gray-800'
    },
    {
      title: 'Startups',
      icon: '🚀',
      description: 'MVP development, scalable solutions, and growth marketing for startups and entrepreneurs',
      link: '/industries/startups',
      color: 'from-purple-600 to-indigo-700'
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-blue-600 to-indigo-700 text-white py-20 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            Industry-Specific <span className="text-yellow-300">Digital Solutions</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            We understand the unique challenges of different industries and deliver tailored digital solutions that drive growth
          </p>
          <a href="/contact" className="inline-block bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
            Discuss Your Industry Needs
          </a>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized digital solutions designed for your industry's specific requirements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <Link 
                key={index} 
                href={industry.link}
                className="group"
              >
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className={`bg-gradient-to-br ${industry.color} p-8 text-center`}>
                    <div className="text-7xl mb-4">{industry.icon}</div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                      {industry.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {industry.description}
                    </p>
                    <div className="flex items-center text-primary font-semibold group-hover:translate-x-2 transition-transform">
                      Learn More
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Industry-Specific Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Industry-Specific Solutions Matter</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Generic solutions don't work. Your industry has unique challenges that require specialized expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Deep Understanding',
                description: 'We know your industry\'s specific challenges and requirements'
              },
              {
                icon: '⚡',
                title: 'Faster Implementation',
                description: 'Pre-built solutions tailored to your industry mean quicker launches'
              },
              {
                icon: '💡',
                title: 'Industry Best Practices',
                description: 'Solutions based on what works best in your specific field'
              },
              {
                icon: '📈',
                title: 'Better ROI',
                description: 'Targeted solutions deliver better results for your business'
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Industry-Focused Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              How we deliver industry-specific solutions
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Industry Analysis',
                description: 'We study your industry, competitors, and market trends'
              },
              {
                step: '02',
                title: 'Custom Strategy',
                description: 'Create a tailored digital strategy for your business'
              },
              {
                step: '03',
                title: 'Solution Development',
                description: 'Build specialized solutions using industry best practices'
              },
              {
                step: '04',
                title: 'Growth Support',
                description: 'Ongoing optimization and support for your growth'
              }
            ].map((process, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-primary/10 mb-4">{process.step}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-primary/20" style={{transform: 'translateX(-50%)'}}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-primary via-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Trusted Across Industries</h2>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Our industry-specific expertise has helped businesses across sectors
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Businesses Served' },
              { number: '6', label: 'Industries Covered' },
              { number: '98%', label: 'Satisfaction Rate' },
              { number: '24/7', label: 'Support Available' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg text-gray-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Can't Find Your Industry?</h2>
          <p className="text-xl text-gray-300 mb-8">
            We work with businesses across all sectors. Contact us to discuss your specific industry needs
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">
              Get Free Consultation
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
