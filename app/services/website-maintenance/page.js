'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function WebsiteMaintenance() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-600 via-red-600 to-orange-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-red-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-500 rounded-full blur-3xl opacity-20"></div>
        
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
                🔧 Website Maintenance Services
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Keep Your Website <span className="text-yellow-300">Secure, Updated</span> & Performance-Optimized
              </h1>
              <p className="text-xl text-orange-100 mb-8 leading-relaxed">
                Professional website maintenance to ensure your site stays fast, secure, and up-to-date with regular updates, monitoring, and support.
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
                  <span className="text-sm font-semibold">24/7 Monitoring</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Daily Backups</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-centers">
                  Get Started Today
                </a>
              </div>
            </div>
            
            <div className="relative animate-fade-in animate-delay-200">
              <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 mb-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between bg-green-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Security Updates</span>
                      <span className="text-green-400 text-xs">✓ Applied</span>
                    </div>
                    <div className="flex items-center justify-between bg-blue-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Performance Check</span>
                      <span className="text-green-400 text-xs">✓ Optimized</span>
                    </div>
                    <div className="flex items-center justify-between bg-orange-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Backup Status</span>
                      <span className="text-green-400 text-xs">✓ Complete</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🔒</div>
                    <div className="text-xs">Secure</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">⚡</div>
                    <div className="text-xs">Fast</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">💾</div>
                    <div className="text-xs">Backed Up</div>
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
              Comprehensive maintenance services to keep your website running smoothly
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🔄',
                title: 'Regular Updates',
                description: 'Keep your website software, plugins, and themes up-to-date',
                features: ['CMS updates', 'Plugin updates', 'Theme updates']
              },
              {
                icon: '🔒',
                title: 'Security Monitoring',
                description: 'Continuous security scanning and threat prevention',
                features: ['Malware scanning', 'Firewall protection', 'SSL monitoring']
              },
              {
                icon: '⚡',
                title: 'Performance Optimization',
                description: 'Regular performance checks and speed improvements',
                features: ['Speed optimization', 'Database cleanup', 'Cache management']
              },
              {
                icon: '📝',
                title: 'Content Updates',
                description: 'Update website content, images, and text as needed',
                features: ['Text changes', 'Image updates', 'Menu modifications']
              },
              {
                icon: '💾',
                title: 'Backup Management',
                description: 'Automated daily backups with secure off-site storage',
                features: ['Daily backups', 'Cloud storage', 'One-click restore']
              },
              {
                icon: '📊',
                title: 'Uptime Monitoring',
                description: '24/7 monitoring with instant downtime alerts',
                features: ['99.9% uptime', 'Instant alerts', 'Quick response']
              },
              {
                icon: '🐛',
                title: 'Bug Fixes',
                description: 'Fix technical issues and errors promptly',
                features: ['Error resolution', 'Broken links', 'Form issues']
              },
              {
                icon: '📈',
                title: 'Analytics & Reports',
                description: 'Monthly reports on website performance and traffic',
                features: ['Traffic analytics', 'Performance reports', 'SEO insights']
              },
              {
                icon: '💬',
                title: 'Priority Support',
                description: 'Fast response times for maintenance requests',
                features: ['Email support', 'Phone support', '24-48 hour response']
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Flexible Maintenance Plans</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the maintenance package that fits your website needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Basic Plan',
                price: '₹9,999',
                period: 'Per Month',
                description: 'Essential maintenance for small websites',
                features: [
                  'Monthly updates (CMS, plugins)',
                  'Security monitoring',
                  'Weekly backups',
                  'Uptime monitoring',
                  'Basic performance optimization',
                  '2 content updates/month',
                  'Email support (48-hour response)'
                ],
                popular: false
              },
              {
                name: 'Standard Plan',
                price: '₹19,999',
                period: 'Per Month',
                description: 'Complete maintenance for growing businesses',
                features: [
                  'Weekly updates (CMS, plugins, themes)',
                  'Advanced security monitoring',
                  'Daily backups with cloud storage',
                  '24/7 uptime monitoring',
                  'Performance optimization',
                  '5 content updates/month',
                  'Bug fixes & error resolution',
                  'Monthly reports',
                  'Priority email & phone support'
                ],
                popular: true
              },
              {
                name: 'Premium Plan',
                price: '₹39,999',
                period: 'Per Month',
                description: 'Enterprise-level maintenance and support',
                features: [
                  'Real-time updates & monitoring',
                  'Enterprise security suite',
                  'Hourly backups with instant restore',
                  '99.9% uptime SLA',
                  'Advanced performance tuning',
                  'Unlimited content updates',
                  'Priority bug fixes (4-hour response)',
                  'Dedicated account manager',
                  '24/7 emergency support'
                ],
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-orange-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-orange-600' : 'text-gray-900'}`}>{plan.price}</span>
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
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg hover:shadow-xl' 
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
            <div className="inline-block bg-orange-600/10 px-4 py-2 rounded-full text-orange-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get answers to common website maintenance questions
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'What does website maintenance include?',
                answer: 'Website maintenance includes regular updates to your CMS, plugins, and themes; security monitoring and malware scanning; daily backups; performance optimization; content updates; bug fixes; uptime monitoring; and monthly reporting. Our goal is to keep your website secure, fast, and running smoothly 24/7.'
              },
              {
                question: 'How often will my website be updated?',
                answer: 'Update frequency depends on your plan. The Basic plan includes monthly updates, Standard plan offers weekly updates, and Premium plan provides real-time monitoring with immediate updates. All plans include emergency security patches applied within 24 hours of release.'
              },
              {
                question: 'Do I get emergency support if my website goes down?',
                answer: 'Yes! All plans include uptime monitoring with instant alerts. Standard and Premium plans include priority support for downtime issues. Premium plan offers 24/7 emergency support with 4-hour response time guarantee. We aim to restore your website as quickly as possible.'
              },
              {
                question: 'Are backups included in all plans?',
                answer: 'Yes, all plans include automated backups. Basic plan offers weekly backups, Standard plan provides daily backups with cloud storage, and Premium plan includes hourly backups with instant restore capability. All backups are stored securely off-site for 30 days.'
              },
              {
                question: 'Can I request content changes?',
                answer: 'Absolutely! Content updates are included in all plans. Basic plan includes 2 content updates per month, Standard plan offers 5 updates, and Premium plan provides unlimited content changes. Updates typically include text changes, image replacements, and menu modifications.'
              },
              {
                question: 'What happens if I need more updates than my plan allows?',
                answer: 'You can either upgrade to a higher plan or purchase additional content update credits at ₹999 per update. We can also provide a custom maintenance package tailored to your specific needs if you require regular extensive updates.'
              },
              {
                question: 'Do you provide monthly reports?',
                answer: 'Yes, Standard and Premium plans include comprehensive monthly reports covering website performance, uptime statistics, security scans, backup status, traffic analytics, and completed maintenance tasks. These reports help you track your website health and performance trends.'
              },
              {
                question: 'Can I cancel my maintenance plan anytime?',
                answer: 'Yes, our maintenance plans are month-to-month with no long-term contracts. You can cancel anytime with 30 days notice. We recommend at least 3-6 months for best results, but there is no cancellation fee or penalty.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-orange-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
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
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-orange-600 via-red-600 to-orange-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Keep Your Website<br />Running Smoothly?
          </h2>
          <p className="text-xl text-orange-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Let us handle the maintenance while you focus on growing your business. Get started today!
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-white text-orange-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
              Get Started Now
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