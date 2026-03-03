'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function ITConsulting() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
        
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
                💡 IT Consulting Services
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Strategic <span className="text-yellow-300">IT Solutions</span> for Business Growth
              </h1>
              <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
                Expert technology guidance to optimize your IT infrastructure, reduce costs, and drive digital transformation with proven strategies.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Certified Experts</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">15+ Years Experience</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">ROI Guaranteed</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-centers">
                  Schedule Consultation
                </a>
              </div>
            </div>
            
            <div className="relative animate-fade-in animate-delay-200">
              <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 mb-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between bg-indigo-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">IT Strategy</span>
                      <span className="text-green-400 text-xs">✓ Optimized</span>
                    </div>
                    <div className="flex items-center justify-between bg-blue-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Cloud Migration</span>
                      <span className="text-green-400 text-xs">✓ Complete</span>
                    </div>
                    <div className="flex items-center justify-between bg-purple-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Security Audit</span>
                      <span className="text-yellow-400 text-xs">● In Progress</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">☁️</div>
                    <div className="text-xs">Cloud</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🔒</div>
                    <div className="text-xs">Security</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📊</div>
                    <div className="text-xs">Analytics</div>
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
              Comprehensive IT consulting services to transform your technology infrastructure
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'IT Strategy Planning',
                description: 'Develop comprehensive technology roadmaps aligned with business goals',
                features: ['Technology assessment', 'Strategic planning', 'Budget optimization']
              },
              {
                icon: '☁️',
                title: 'Cloud Migration',
                description: 'Seamless transition to cloud infrastructure for scalability and cost savings',
                features: ['AWS/Azure/GCP setup', 'Data migration', 'Cloud optimization']
              },
              {
                icon: '🔒',
                title: 'Cybersecurity',
                description: 'Protect your business with enterprise-grade security measures',
                features: ['Security audits', 'Compliance consulting', 'Incident response']
              },
              {
                icon: '🏗️',
                title: 'System Architecture',
                description: 'Design scalable and efficient IT infrastructure',
                features: ['Architecture design', 'Technology selection', 'Integration planning']
              },
              {
                icon: '⚡',
                title: 'Performance Optimization',
                description: 'Improve system efficiency and reduce operational costs',
                features: ['System analysis', 'Bottleneck resolution', 'Cost reduction']
              },
              {
                icon: '📈',
                title: 'Digital Transformation',
                description: 'Modernize operations with cutting-edge technology',
                features: ['Process automation', 'AI/ML integration', 'Legacy system upgrade']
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Flexible Pricing Plans</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the consulting package that fits your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Strategy Session',
                price: '₹24,999',
                period: 'One-time',
                description: 'Perfect for initial assessment and planning',
                features: [
                  'IT infrastructure assessment',
                  '2-hour consultation',
                  'Strategic recommendations report',
                  'Technology roadmap',
                  'Budget planning guidance',
                  'Priority action items',
                  '1 month email support'
                ],
                popular: false
              },
              {
                name: 'Monthly Consulting',
                price: '₹49,999',
                period: 'Per Month',
                description: 'Ongoing guidance for growing businesses',
                features: [
                  'Weekly consultation calls',
                  'Unlimited email support',
                  'Strategic planning',
                  'Vendor management',
                  'Technology selection',
                  'Security monitoring',
                  'Performance reports',
                  'Emergency support',
                  'Quarterly reviews'
                ],
                popular: true
              },
              {
                name: 'Enterprise Package',
                price: 'Custom',
                period: 'Annual Contract',
                description: 'Comprehensive IT leadership',
                features: [
                  'Dedicated IT strategist',
                  'CTO-level consultation',
                  'Full infrastructure oversight',
                  'Team training & development',
                  'Vendor negotiations',
                  '24/7 priority support',
                  'Custom SLAs',
                  'Board-ready reports',
                  'Digital transformation roadmap'
                ],
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-indigo-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-indigo-600' : 'text-gray-900'}`}>{plan.price}</span>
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
                      ? 'bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg hover:shadow-xl' 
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
            <div className="inline-block bg-indigo-600/10 px-4 py-2 rounded-full text-indigo-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get answers to common IT consulting questions
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'What does an IT consultant do?',
                answer: 'IT consultants provide expert guidance on technology strategy, infrastructure optimization, digital transformation, and solving complex technical challenges. We assess your current systems, identify opportunities for improvement, and develop actionable plans to align technology with your business goals.'
              },
              {
                question: 'How quickly can I expect to see results?',
                answer: 'Initial improvements can be seen within 30-60 days, such as cost optimizations and process improvements. Strategic initiatives like cloud migration or digital transformation typically show significant ROI within 3-6 months. We provide quarterly reviews to track progress and adjust strategies.'
              },
              {
                question: 'Do I need an in-house IT team to work with you?',
                answer: 'No, we can work with businesses of any size. We can serve as your complete IT department, supplement your existing team, or provide specialized expertise for specific projects. Our consultants integrate seamlessly with your organization regardless of your internal resources.'
              },
              {
                question: 'What industries do you specialize in?',
                answer: 'We have experience across multiple industries including healthcare, finance, retail, manufacturing, education, and professional services. Our consultants stay current with industry-specific compliance requirements and best practices to provide relevant, actionable guidance.'
              },
              {
                question: 'How do you ensure data security and confidentiality?',
                answer: 'We follow strict security protocols including signed NDAs, encrypted communications, secure access controls, and compliance with industry standards (ISO 27001, SOC 2). All consultants undergo background checks and security training. We can work within your existing security framework.'
              },
              {
                question: 'Can you help with cloud migration?',
                answer: 'Yes, cloud migration is one of our core services. We handle everything from assessment and planning to execution and optimization. We work with all major cloud providers (AWS, Azure, Google Cloud) and ensure minimal downtime during migration while optimizing for cost and performance.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-indigo-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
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
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-indigo-600 via-blue-700 to-indigo-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Transform Your<br />IT Infrastructure?
          </h2>
          <p className="text-xl text-indigo-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Schedule a free consultation with our IT experts and discover how we can optimize your technology investments.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-white text-indigo-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
              Schedule Consultation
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