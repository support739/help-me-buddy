'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function WebDevelopment() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-blue-700 to-blue-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-primary rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <Link href="/services" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors group">
            <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Services
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-block bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm mb-6 border border-white/20">
                💻 Web Development Services
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                High-Performance <span className="text-yellow-300">Websites</span> That Convert
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Build custom, responsive websites with cutting-edge technologies. Optimized for speed, SEO, and user experience to drive measurable business growth.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">99.9% Uptime</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">SEO Optimized</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Mobile First</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center">
                  Get Free Consultation
                </a>
              </div>
            </div>
            
            <div className="relative animate-fade-in animate-delay-200">
              <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 mb-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-3 font-mono text-sm">
                    <div className="text-green-400">{'<'}<span className="text-blue-400">header</span>{'>'}</div>
                    <div className="text-green-400 ml-4">{'<'}<span className="text-blue-400">nav</span> <span className="text-yellow-400">className</span>=<span className="text-orange-400">"responsive"</span>{'>'}</div>
                    <div className="text-gray-400 ml-8">// Modern & Fast</div>
                    <div className="text-green-400 ml-4">{'</'}<span className="text-blue-400">nav</span>{'>'}</div>
                    <div className="text-green-400">{'</'}<span className="text-blue-400">header</span>{'>'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">⚛️</div>
                    <div className="text-xs">React</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">▲</div>
                    <div className="text-xs">Next.js</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🎨</div>
                    <div className="text-xs">Tailwind</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* What's Included Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">What's Included</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need for a professional, high-performing website that drives results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🎨',
                title: 'Custom UI/UX Design',
                description: 'Beautiful, user-friendly interfaces designed specifically for your brand and audience',
                features: ['Wireframing & prototyping', 'Brand-aligned design', 'User research & testing']
              },
              {
                icon: '⚡',
                title: 'Lightning-Fast Performance',
                description: 'Optimized for speed with Google Core Web Vitals compliance',
                features: ['Page load under 2 seconds', 'Image optimization', 'Code splitting & lazy loading']
              },
              {
                icon: '📱',
                title: 'Fully Responsive Design',
                description: 'Seamless experience across all devices and screen sizes',
                features: ['Mobile-first approach', 'Tablet optimization', 'Desktop perfection']
              },
              {
                icon: '🔍',
                title: 'SEO Optimization',
                description: 'Built-in SEO best practices to rank higher on search engines',
                features: ['Meta tags & schema markup', 'Sitemap & robots.txt', 'Performance optimization']
              },
              {
                icon: '🔒',
                title: 'Security & SSL',
                description: 'Enterprise-grade security to protect your website and users',
                features: ['SSL certificate included', 'DDoS protection', 'Regular security updates']
              },
              {
                icon: '📊',
                title: 'Analytics Integration',
                description: 'Track user behavior and measure your success',
                features: ['Google Analytics setup', 'Conversion tracking', 'Custom dashboards']
              },
              {
                icon: '🔄',
                title: 'CMS Integration',
                description: 'Easy content management without technical knowledge',
                features: ['WordPress/Headless CMS', 'Content editor', 'Media management']
              },
              {
                icon: '🚀',
                title: 'Deployment & Hosting',
                description: 'Fast, reliable hosting with automatic deployments',
                features: ['Cloud hosting setup', 'CDN integration', 'Automatic backups']
              },
              {
                icon: '💬',
                title: 'Support & Maintenance',
                description: '3 months free support and maintenance included',
                features: ['Bug fixes', 'Content updates', 'Technical support']
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                <ul className="space-y-2">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-900 via-gray-800 to-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Technology Stack</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We use cutting-edge technologies to build modern, scalable web solutions
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-primary">Frontend</h3>
              <div className="space-y-4">
                {[
                  { name: 'React.js', icon: '⚛️', desc: 'UI Library' },
                  { name: 'Next.js', icon: '▲', desc: 'React Framework' },
                  { name: 'Tailwind CSS', icon: '🎨', desc: 'Styling' },
                  { name: 'TypeScript', icon: '📘', desc: 'Type Safety' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-primary">Backend</h3>
              <div className="space-y-4">
                {[
                  { name: 'Node.js', icon: '🟢', desc: 'Runtime' },
                  { name: 'Express.js', icon: '🚂', desc: 'Framework' },
                  { name: 'Python', icon: '🐍', desc: 'Backend Language' },
                  { name: 'PHP', icon: '🐘', desc: 'Server-side' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-primary">Database</h3>
              <div className="space-y-4">
                {[
                  { name: 'MongoDB', icon: '🍃', desc: 'NoSQL' },
                  { name: 'PostgreSQL', icon: '🐘', desc: 'Relational DB' },
                  { name: 'MySQL', icon: '🐬', desc: 'SQL Database' },
                  { name: 'Firebase', icon: '🔥', desc: 'Real-time DB' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-primary">Deployment</h3>
              <div className="space-y-4">
                {[
                  { name: 'Vercel', icon: '▲', desc: 'Hosting' },
                  { name: 'AWS', icon: '☁️', desc: 'Cloud Services' },
                  { name: 'Docker', icon: '🐳', desc: 'Containerization' },
                  { name: 'GitHub', icon: '🐙', desc: 'Version Control' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Transparent Pricing</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your business needs. All plans include 3 months free support.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '₹49,999',
                period: 'One-time',
                description: 'Perfect for small businesses and startups',
                features: [
                  'Up to 5 pages',
                  'Responsive design',
                  'Basic SEO setup',
                  'Contact form',
                  'Social media integration',
                  'SSL certificate',
                  '3 months support',
                  '2 rounds of revisions'
                ],
                popular: false,
                color: 'gray'
              },
              {
                name: 'Professional',
                price: '₹99,999',
                period: 'One-time',
                description: 'Most popular for growing businesses',
                features: [
                  'Up to 15 pages',
                  'Advanced responsive design',
                  'Complete SEO optimization',
                  'CMS integration',
                  'Custom animations',
                  'Blog functionality',
                  'E-commerce (up to 50 products)',
                  'Analytics dashboard',
                  'Email integration',
                  '3 months support',
                  '3 rounds of revisions'
                ],
                popular: true,
                color: 'primary'
              },
              {
                name: 'Enterprise',
                price: '₹2,49,999+',
                period: 'Custom',
                description: 'For large-scale applications',
                features: [
                  'Unlimited pages',
                  'Custom web application',
                  'Advanced features & integrations',
                  'Multi-language support',
                  'Advanced e-commerce',
                  'API development',
                  'Third-party integrations',
                  'Custom admin panel',
                  'Performance optimization',
                  'Security audit',
                  '6 months support',
                  'Unlimited revisions'
                ],
                popular: false,
                color: 'gray'
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-primary transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-primary' : 'text-gray-900'}`}>{plan.price}</span>
                  </div>
                  <span className="text-gray-500 text-sm">{plan.period}</span>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <a 
                  href="/contact" 
                  className={`block text-center py-4 px-6 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Need a custom solution? <a href="/contact" className="text-primary font-semibold hover:underline">Contact us</a> for a personalized quote.</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No hidden fees
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Flexible payment plans
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Money-back guarantee
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-primary/10 px-4 py-2 rounded-full text-primary font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get instant answers to common questions about our web development services
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'How long does it take to build a website?',
                answer: 'Typically, a standard website takes 4-8 weeks from start to launch. This includes planning, design, development, testing, and revisions. Complex web applications may take 3-6 months. We provide a detailed timeline during our initial consultation based on your specific requirements.'
              },
              {
                question: 'Do you provide website hosting and domain registration?',
                answer: 'Yes! We offer comprehensive hosting solutions with 99.9% uptime guarantee, SSL certificates, and CDN integration. We can also help you register and manage your domain name. Our hosting packages include automatic backups, security monitoring, and technical support.'
              },
              {
                question: 'Will my website be mobile-friendly and SEO optimized?',
                answer: 'Absolutely! All our websites are built with a mobile-first approach and are fully responsive across all devices. We implement SEO best practices including meta tags, schema markup, optimized images, fast loading times, and clean code structure to help your site rank higher on search engines.'
              },
              {
                question: 'Can I update the website content myself after launch?',
                answer: 'Yes! We integrate user-friendly CMS (Content Management Systems) like WordPress, Contentful, or custom admin panels that allow you to easily update text, images, and other content without any technical knowledge. We also provide training and documentation to help you manage your site.'
              },
              {
                question: 'What happens after the 3-month free support period?',
                answer: 'After the initial 3-month support period, you can choose from our maintenance packages starting at ₹5,999/month. This includes regular updates, security patches, content changes, performance monitoring, and priority support. You can also opt for pay-as-you-go support if preferred.'
              },
              {
                question: 'Do you offer e-commerce functionality?',
                answer: 'Yes! We build custom e-commerce solutions with payment gateway integration (Razorpay, PayPal, Stripe), inventory management, order tracking, customer accounts, and more. We work with platforms like WooCommerce, Shopify, or custom solutions based on your needs.'
              },
              {
                question: 'What if I need changes or additional features later?',
                answer: 'We build scalable websites that can grow with your business. After launch, you can request additional features, pages, or functionality. We provide hourly rates (₹1,500-3,000/hour) for post-launch enhancements, or we can create a custom quote for larger projects.'
              },
              {
                question: 'Do you redesign existing websites?',
                answer: 'Absolutely! We offer website redesign services to modernize your existing site, improve performance, enhance user experience, and implement new features. We can work with your current platform or migrate to a new one while preserving your SEO rankings and existing content.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-primary flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div 
                  className={`px-8 overflow-hidden transition-all duration-300 ${
                    openFAQ === index ? 'max-h-96 pb-6' : 'max-h-0'
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center bg-gradient-to-r from-primary/10 to-blue-600/10 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Our team is here to help! Get in touch with us for personalized answers.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 inline-flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Chat with Us
              </a>
              <a href="tel:+919119142242" className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-all duration-300 inline-flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-primary via-blue-700 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Build Your<br />Dream Website?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join 500+ satisfied clients who have transformed their online presence with Help Me Buddy. 
            Let's create something extraordinary together!
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">500+</div>
              <div className="text-sm text-blue-100">Projects Delivered</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">98%</div>
              <div className="text-sm text-blue-100">Client Satisfaction</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm text-blue-100">Support Available</div>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="/contact" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center text-lg">
              Start Your Project
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a href="tel:+919119142242" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center text-lg">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 91191 42242
            </a>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-blue-100">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">Free consultation • No obligation • Quick response</span>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="mb-16 animate-fade-in-up animate-delay-200">
        <h2 className="text-3xl font-bold text-center mb-8">Key Benefits</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:scale-105 transition-transform duration-300">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Fast Performance</h3>
            <p className="text-gray-600">Optimized for speed to improve user experience and SEO rankings.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:scale-105 transition-transform duration-300">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-2">Secure & Reliable</h3>
            <p className="text-gray-600">Built with security best practices to protect your data and users.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:scale-105 transition-transform duration-300">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-semibold mb-2">Mobile Responsive</h3>
            <p className="text-gray-600">Seamlessly adapts to all devices for maximum accessibility.</p>
          </div>
        </div>
      </section>

    </main>
  )
}