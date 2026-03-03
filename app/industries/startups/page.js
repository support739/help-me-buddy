'use client';
import Link from 'next/link';

export default function Startups() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-800 text-white py-20 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <Link href="/industries" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors group">
            <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Industries
          </Link>
          
          <div className="text-center">
            <div className="text-6xl mb-6">🚀</div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              Tech Solutions for <span className="text-yellow-300">Startups & Entrepreneurs</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Affordable, scalable, and fast digital solutions to help your startup succeed from day one
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-white text-indigo-700 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
                Start Your Project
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Challenges Faced by Startups</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the unique challenges startups face when building their digital presence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '💰',
                title: 'Limited Budget',
                description: 'Need quality solutions without spending fortune on development'
              },
              {
                icon: '⏰',
                title: 'Time to Market',
                description: 'Need to launch MVP quickly to validate business idea'
              },
              {
                icon: '📈',
                title: 'Scalability Issues',
                description: 'Need solutions that can grow as startup scales rapidly'
              },
              {
                icon: '🎯',
                title: 'No Tech Expertise',
                description: 'Non-technical founders need guidance on technology decisions'
              },
              {
                icon: '🔧',
                title: 'Frequent Changes',
                description: 'Need flexibility to pivot and iterate based on market feedback'
              },
              {
                icon: '🌟',
                title: 'Standing Out',
                description: 'Difficulty differentiating in crowded marketplace'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Startup Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Affordable, scalable solutions designed specifically for startups and early-stage companies
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: '🎯',
                title: 'MVP Development',
                features: [
                  'Rapid prototyping and development',
                  'Core features only approach',
                  'User feedback integration',
                  'Iterative development cycles',
                  'Cost-effective development',
                  'Quick time to market (4-8 weeks)'
                ]
              },
              {
                icon: '📱',
                title: 'Startup Website & App',
                features: [
                  'Modern, responsive design',
                  'Landing page optimization',
                  'Mobile app development',
                  'Payment gateway integration',
                  'Analytics and tracking',
                  'SEO optimization'
                ]
              },
              {
                icon: '🚀',
                title: 'Growth Marketing',
                features: [
                  'Digital marketing strategy',
                  'Social media marketing',
                  'Content marketing',
                  'Email campaigns',
                  'Growth hacking techniques',
                  'Performance tracking'
                ]
              },
              {
                icon: '💼',
                title: 'Startup Tech Consulting',
                features: [
                  'Technology stack selection',
                  'Architecture planning',
                  'Cloud infrastructure setup',
                  'Security best practices',
                  'Scalability planning',
                  'CTO as a service'
                ]
              }
            ].map((solution, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-2xl shadow-lg border border-purple-200">
                <div className="text-5xl mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                <ul className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-purple-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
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

      {/* Startup Packages */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Startup-Friendly Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Affordable packages designed for different startup stages
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Launch Package',
                price: '₹49,999',
                description: 'Perfect for idea-stage startups',
                features: [
                  'Landing page website',
                  'Basic SEO setup',
                  'Contact forms',
                  'Social media setup',
                  'Google Analytics',
                  'Mobile responsive'
                ],
                popular: false
              },
              {
                name: 'Growth Package',
                price: '₹1,49,999',
                description: 'For startups ready to scale',
                features: [
                  'Full-featured website/app',
                  'User authentication',
                  'Dashboard & admin panel',
                  'Payment integration',
                  'Advanced SEO',
                  '3 months support'
                ],
                popular: true
              },
              {
                name: 'Scale Package',
                price: 'Custom',
                description: 'For funded startups',
                features: [
                  'Custom web/mobile app',
                  'Advanced features',
                  'Cloud infrastructure',
                  'API development',
                  'Dedicated team',
                  'Ongoing support'
                ],
                popular: false
              }
            ].map((pkg, index) => (
              <div key={index} className={`bg-white p-8 rounded-2xl shadow-lg ${pkg.popular ? 'ring-4 ring-purple-500 relative' : ''}`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-purple-600 mb-2">{pkg.price}</div>
                <p className="text-gray-600 mb-6">{pkg.description}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="/contact" className={`block text-center px-6 py-3 rounded-xl font-bold transition-all ${
                  pkg.popular 
                    ? 'bg-purple-600 text-white hover:bg-purple-700' 
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}>
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Startups Choose Us</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We're the go-to tech partner for emerging startups
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '💰', title: 'Affordable Pricing', description: 'Startup-friendly packages with flexible payment' },
              { icon: '⚡', title: 'Fast Delivery', description: 'Launch your MVP in 4-8 weeks' },
              { icon: '🔧', title: 'Flexible & Agile', description: 'Easy to pivot and make changes' },
              { icon: '🚀', title: 'Growth Focused', description: 'Built to scale as you grow' }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-300">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Startup Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've helped numerous startups launch and scale their digital products
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: '50+', label: 'Startups Launched' },
              { number: '4-8 weeks', label: 'Average MVP Time' },
              { number: '95%', label: 'Client Satisfaction' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-8 bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl">
                <div className="text-5xl font-bold text-purple-600 mb-2">{stat.number}</div>
                <div className="text-lg text-gray-700 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Launch Your Startup?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Let's discuss your idea and create a roadmap to bring it to life
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-purple-700 transition-all">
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
