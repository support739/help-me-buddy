'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function WebsiteOptimization() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-amber-600 via-orange-600 to-amber-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-500 rounded-full blur-3xl opacity-20"></div>
        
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
                ⚡ Website Optimization Services
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Boost <span className="text-yellow-300">Speed, Performance</span> & Conversion Rates
              </h1>
              <p className="text-xl text-amber-100 mb-8 leading-relaxed">
                Transform your website into a high-performing conversion machine with expert speed optimization, Core Web Vitals tuning, and user experience enhancements.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">90+ PageSpeed Score</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">3x Faster Load Times</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Up to 40% More Conversions</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-amber-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-centers">
                  Get Free Audit
                </a>
              </div>
            </div>
            
            <div className="relative animate-fade-in animate-delay-200">
              <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 mb-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between bg-green-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Page Speed</span>
                      <span className="text-green-400 text-xs font-bold">95/100</span>
                    </div>
                    <div className="flex items-center justify-between bg-blue-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Core Web Vitals</span>
                      <span className="text-green-400 text-xs">✓ Passed</span>
                    </div>
                    <div className="flex items-center justify-between bg-amber-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Load Time</span>
                      <span className="text-green-400 text-xs">1.2s</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🚀</div>
                    <div className="text-xs">Fast</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📱</div>
                    <div className="text-xs">Mobile</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">💯</div>
                    <div className="text-xs">Optimized</div>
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
              Comprehensive optimization services to maximize your website performance
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🚀',
                title: 'Speed Optimization',
                description: 'Dramatically reduce load times for better user experience',
                features: ['Image optimization', 'Code minification', 'Lazy loading']
              },
              {
                icon: '📊',
                title: 'Core Web Vitals',
                description: 'Improve Google ranking signals and user metrics',
                features: ['LCP optimization', 'FID improvements', 'CLS fixes']
              },
              {
                icon: '🖼️',
                title: 'Image Optimization',
                description: 'Compress and optimize all images without quality loss',
                features: ['WebP conversion', 'Responsive images', 'CDN integration']
              },
              {
                icon: '⚙️',
                title: 'Code Optimization',
                description: 'Clean, efficient code for faster execution',
                features: ['CSS minification', 'JavaScript bundling', 'HTML compression']
              },
              {
                icon: '💾',
                title: 'Caching Strategy',
                description: 'Implement smart caching for repeat visitors',
                features: ['Browser caching', 'Server caching', 'CDN caching']
              },
              {
                icon: '🗄️',
                title: 'Database Optimization',
                description: 'Clean and optimize database queries',
                features: ['Query optimization', 'Index management', 'Cache layer']
              },
              {
                icon: '📱',
                title: 'Mobile Optimization',
                description: 'Perfect performance on all mobile devices',
                features: ['Responsive design', 'Touch optimization', 'Mobile-first approach']
              },
              {
                icon: '🔍',
                title: 'SEO Performance',
                description: 'Technical SEO improvements for better rankings',
                features: ['Meta optimization', 'Schema markup', 'Sitemap updates']
              },
              {
                icon: '📈',
                title: 'Conversion Rate Optimization',
                description: 'Improve user experience to boost conversions',
                features: ['A/B testing', 'UX improvements', 'Form optimization']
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

      {/* Pricing Plans Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Optimization Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the optimization level that fits your needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Performance Audit',
                price: '₹14,999',
                period: 'One-time',
                description: 'Detailed analysis and recommendations',
                features: [
                  'Performance audit report',
                  'Speed analysis',
                  'Core Web Vitals assessment',
                  'SEO performance review',
                  'Actionable recommendations',
                  'Priority improvements list',
                  '1-hour consultation'
                ],
                popular: false
              },
              {
                name: 'Full Optimization',
                price: '₹49,999',
                period: 'One-time',
                description: 'Complete performance overhaul',
                features: [
                  'Everything in Performance Audit',
                  'Complete speed optimization',
                  'Image & code optimization',
                  'Caching implementation',
                  'Database optimization',
                  'Mobile optimization',
                  'Core Web Vitals fixes',
                  'Before/after reports',
                  '30-day support'
                ],
                popular: true
              },
              {
                name: 'Ongoing Optimization',
                price: '₹29,999',
                period: 'Per Month',
                description: 'Continuous performance monitoring',
                features: [
                  'Monthly performance audits',
                  'Ongoing speed improvements',
                  'Core Web Vitals monitoring',
                  'Regular code optimization',
                  'Image optimization',
                  'Monthly reports',
                  'Priority support',
                  'Emergency fixes',
                  'Quarterly strategy reviews'
                ],
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-amber-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-amber-600' : 'text-gray-900'}`}>{plan.price}</span>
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
                      ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-amber-600/10 px-4 py-2 rounded-full text-amber-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get answers to common website optimization questions
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'What improvements can I expect from website optimization?',
                answer: 'Most clients see 50-70% reduction in load times, 90+ Google PageSpeed scores, improved Core Web Vitals, better SEO rankings, and 20-40% increase in conversion rates. Actual results depend on your current website state, but we guarantee measurable improvements in speed, performance, and user experience metrics.'
              },
              {
                question: 'How long does the optimization process take?',
                answer: 'Performance audits are completed within 2-3 business days. Full optimization typically takes 1-2 weeks depending on website complexity. We provide immediate quick wins followed by comprehensive optimization. Ongoing optimization packages include continuous improvements every month.'
              },
              {
                question: 'Will optimization affect my website design or functionality?',
                answer: 'No, optimization improves performance without changing your design or functionality. We focus on behind-the-scenes improvements like code optimization, image compression, caching, and database tuning. Your website will look exactly the same but load significantly faster.'
              },
              {
                question: 'Do you optimize for mobile devices?',
                answer: 'Yes! Mobile optimization is a core part of our service. We ensure your website performs excellently on all devices with responsive images, touch optimization, mobile-first caching, and device-specific optimizations. Mobile users will experience dramatically improved speed and usability.'
              },
              {
                question: 'What is included in the Core Web Vitals optimization?',
                answer: 'We optimize all three Core Web Vitals metrics: Largest Contentful Paint (LCP) for load speed, First Input Delay (FID) for interactivity, and Cumulative Layout Shift (CLS) for visual stability. These are critical Google ranking factors and directly impact user experience and search rankings.'
              },
              {
                question: 'Can you optimize e-commerce websites?',
                answer: 'Absolutely! We specialize in e-commerce optimization including product image optimization, checkout flow improvements, shopping cart speed, payment gateway optimization, and inventory management system tuning. Faster e-commerce sites see significant increases in sales and customer satisfaction.'
              },
              {
                question: 'Do you provide performance guarantees?',
                answer: 'Yes, we guarantee measurable improvements. For full optimization packages, we target 90+ PageSpeed scores, sub-2-second load times, and passing Core Web Vitals. If we do not achieve significant improvements, we will continue working until we do or provide a full refund within the first 30 days.'
              },
              {
                question: 'What happens after the optimization is complete?',
                answer: 'After optimization, we provide detailed before/after reports showing improvements. Full optimization includes 30 days of free support. For ongoing maintenance, consider our monthly optimization package which includes continuous monitoring, monthly improvements, and priority support to maintain peak performance.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-amber-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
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
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-amber-600 via-orange-600 to-amber-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Supercharge<br />Your Website Speed?
          </h2>
          <p className="text-xl text-amber-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Get a free performance audit and discover how much faster your website can be!
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-white text-amber-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
              Get Free Audit
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a href="tel:+919119142242" className="bg-white/10 backdrop-blur-sm text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 91191 42242
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}