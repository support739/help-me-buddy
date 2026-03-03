'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function DigitalMarketing() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-cyan-700 to-blue-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        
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
                📈 Digital Marketing Services
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Data-Driven <span className="text-yellow-300">Marketing</span> That Delivers Results
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Comprehensive digital marketing strategies to grow your brand, generate leads, and drive sales across all digital channels.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">ROI Focused</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">Multi-Channel</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Performance Tracking</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center">
                  Get Free Strategy Call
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
                    <div className="text-purple-400">Campaign Metrics:</div>
                    <div className="text-green-400">{'>'} CTR: <span className="text-yellow-400">4.5%</span></div>
                    <div className="text-green-400">{'>'} Conversions: <span className="text-yellow-400">+250%</span></div>
                    <div className="text-green-400">{'>'} ROI: <span className="text-yellow-400">5.2x</span></div>
                    <div className="text-gray-400">// Measurable Growth</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📊</div>
                    <div className="text-xs">Analytics</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🎯</div>
                    <div className="text-xs">Targeting</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📱</div>
                    <div className="text-xs">Social</div>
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
              Complete digital marketing services to maximize your online presence and drive growth
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'PPC Advertising',
                description: 'Google Ads and social media advertising for immediate results',
                features: ['Campaign setup & management', 'A/B testing', 'ROI optimization']
              },
              {
                icon: '📱',
                title: 'Social Media Marketing',
                description: 'Build and engage your audience across social platforms',
                features: ['Content creation', 'Community management', 'Paid social campaigns']
              },
              {
                icon: '✍️',
                title: 'Content Marketing',
                description: 'Strategic content that attracts and converts customers',
                features: ['Blog writing', 'Video content', 'Infographics']
              },
              {
                icon: '📧',
                title: 'Email Marketing',
                description: 'Nurture leads and retain customers with email campaigns',
                features: ['Campaign design', 'List segmentation', 'Automation']
              },
              {
                icon: '🔍',
                title: 'SEO & SEM',
                description: 'Improve visibility and drive organic search traffic',
                features: ['Keyword research', 'On-page optimization', 'Link building']
              },
              {
                icon: '📊',
                title: 'Analytics & Reporting',
                description: 'Track performance and optimize with data insights',
                features: ['Custom dashboards', 'Monthly reports', 'KPI tracking']
              },
              {
                icon: '🎨',
                title: 'Brand Strategy',
                description: 'Build a consistent brand identity across channels',
                features: ['Brand positioning', 'Visual identity', 'Message framework']
              },
              {
                icon: '💰',
                title: 'Conversion Optimization',
                description: 'Turn visitors into customers with CRO strategies',
                features: ['Landing page optimization', 'Funnel analysis', 'A/B testing']
              },
              {
                icon: '💬',
                title: 'Ongoing Support',
                description: 'Continuous optimization and strategic guidance',
                features: ['Monthly strategy calls', 'Performance optimization', 'Trend adaptation']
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

      {/* Marketing Tools Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-900 via-gray-800 to-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Professional Marketing Tools</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Industry-leading platforms to power your marketing success
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-blue-400">Advertising</h3>
              <div className="space-y-4">
                {[
                  { name: 'Google Ads', icon: '🔍', desc: 'Search & Display' },
                  { name: 'Facebook Ads', icon: '📘', desc: 'Social Advertising' },
                  { name: 'LinkedIn Ads', icon: '💼', desc: 'B2B Marketing' },
                  { name: 'Instagram Ads', icon: '📸', desc: 'Visual Ads' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-blue-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-blue-400">Analytics</h3>
              <div className="space-y-4">
                {[
                  { name: 'Google Analytics', icon: '📊', desc: 'Web Analytics' },
                  { name: 'HubSpot', icon: '🎯', desc: 'Marketing Hub' },
                  { name: 'Hotjar', icon: '🔥', desc: 'User Behavior' },
                  { name: 'SEMrush', icon: '📈', desc: 'SEO & PPC' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-blue-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-blue-400">Social Media</h3>
              <div className="space-y-4">
                {[
                  { name: 'Hootsuite', icon: '🦉', desc: 'Social Management' },
                  { name: 'Buffer', icon: '📱', desc: 'Scheduling' },
                  { name: 'Canva', icon: '🎨', desc: 'Design Tool' },
                  { name: 'Sprout Social', icon: '🌱', desc: 'Engagement' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-blue-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-blue-400">Email & CRM</h3>
              <div className="space-y-4">
                {[
                  { name: 'Mailchimp', icon: '📧', desc: 'Email Marketing' },
                  { name: 'ActiveCampaign', icon: '⚡', desc: 'Automation' },
                  { name: 'Salesforce', icon: '☁️', desc: 'CRM Platform' },
                  { name: 'ConvertKit', icon: '💌', desc: 'Creator Email' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-blue-400/50 hover:bg-white/10 transition-all">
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
              Flexible digital marketing plans that scale with your business.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '₹19,999',
                period: 'Per Month',
                description: 'Perfect for small businesses',
                features: [
                  '2 social media platforms',
                  'Content creation (8 posts/month)',
                  'Basic SEO',
                  'Email marketing (1 campaign/month)',
                  'Monthly analytics report',
                  'Community management',
                  'Ad spend up to ₹10,000'
                ],
                popular: false,
                color: 'gray'
              },
              {
                name: 'Professional',
                price: '₹39,999',
                period: 'Per Month',
                description: 'Most popular for growing brands',
                features: [
                  '4 social media platforms',
                  'Content creation (20 posts/month)',
                  'Advanced SEO',
                  'Email marketing (4 campaigns/month)',
                  'PPC campaign management',
                  'Content marketing (2 blogs/month)',
                  'Weekly reporting',
                  'Ad spend up to ₹50,000',
                  'Conversion tracking',
                  'Dedicated account manager'
                ],
                popular: true,
                color: 'blue'
              },
              {
                name: 'Enterprise',
                price: '₹79,999',
                period: 'Per Month',
                description: 'For established brands',
                features: [
                  'All social platforms',
                  'Unlimited content creation',
                  'Complete SEO strategy',
                  'Advanced email automation',
                  'Multi-channel PPC',
                  'Content marketing (8+ blogs/month)',
                  'Video marketing',
                  'Influencer partnerships',
                  'Custom reporting',
                  'Dedicated marketing team',
                  'Unlimited ad spend management'
                ],
                popular: false,
                color: 'gray'
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-blue-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-blue-600' : 'text-gray-900'}`}>{plan.price}</span>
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
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Need a custom solution? <a href="/contact" className="text-blue-600 font-semibold hover:underline">Contact us</a> for a personalized quote.</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No setup fees
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Cancel anytime
              </span>
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Performance guarantee
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-600/10 px-4 py-2 rounded-full text-blue-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get instant answers to common questions about our digital marketing services
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'What digital marketing channels do you specialize in?',
                answer: 'We offer comprehensive digital marketing across all major channels including SEO, PPC (Google Ads, social media ads), social media marketing, content marketing, email marketing, and influencer marketing. Our multi-channel approach ensures your brand reaches customers wherever they are online, with consistent messaging and optimized performance across platforms.'
              },
              {
                question: 'How do you measure digital marketing success?',
                answer: 'We track key performance indicators (KPIs) specific to your goals, including website traffic, conversion rates, cost per acquisition (CPA), return on ad spend (ROAS), engagement rates, and revenue generated. We provide transparent monthly reports with actionable insights and use advanced analytics tools like Google Analytics, Facebook Pixel, and custom dashboards to monitor performance in real-time.'
              },
              {
                question: 'What\'s the difference between SEO and PPC?',
                answer: 'SEO (Search Engine Optimization) is a long-term organic strategy to improve search rankings naturally - it takes time but provides sustainable results. PPC (Pay-Per-Click) provides immediate visibility through paid ads - you pay only when someone clicks. We recommend a balanced approach: PPC for immediate traffic and leads while building long-term SEO for sustainable growth and lower customer acquisition costs.'
              },
              {
                question: 'How much should I spend on digital marketing?',
                answer: 'Digital marketing budgets typically range from 7-15% of revenue, depending on industry, growth stage, and goals. For new businesses, we often recommend starting with ₹30,000-50,000/month including ad spend. We\'ll work with your budget to prioritize the most impactful channels. As you see ROI, you can scale investment. Our approach focuses on measurable returns from day one.'
              },
              {
                question: 'Do you work with businesses in my industry?',
                answer: 'Yes! We\'ve successfully executed digital marketing campaigns across diverse industries including e-commerce, B2B services, healthcare, education, real estate, hospitality, and more. Our data-driven approach adapts to any industry. We research your specific market, competitors, and target audience to create customized strategies that work for your unique business goals.'
              },
              {
                question: 'How long does it take to see results?',
                answer: 'Timeline varies by channel: PPC and social ads can drive results within days, email marketing within weeks, while SEO and content marketing typically show significant results in 3-6 months. We provide quick wins with paid advertising while building sustainable organic growth. Most clients see measurable improvements in traffic and leads within the first 30-60 days.'
              },
              {
                question: 'Do I need to sign a long-term contract?',
                answer: 'No, we offer flexible month-to-month agreements without long-term commitments. While digital marketing works best with consistent effort over time, we\'re confident in our results and don\'t believe in locking clients into restrictive contracts. Most clients choose to continue long-term because they see positive ROI and value in our partnership.'
              },
              {
                question: 'Can you guarantee specific results?',
                answer: 'While we can\'t guarantee specific rankings or exact conversion numbers (no honest agency can), we do guarantee our commitment to your success, transparent reporting, and continuous optimization based on data. We set realistic expectations, track progress rigorously, and adjust strategies to maximize ROI. Most clients see 3-5x return on their investment within 6-12 months.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-blue-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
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
          
          <div className="mt-12 text-center bg-gradient-to-r from-blue-600/10 to-cyan-600/10 rounded-2xl p-8 border border-blue-600/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Our marketing experts are here to help! Get in touch for personalized answers.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 inline-flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Chat with Us
              </a>
              <a href="tel:+919119142242" className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-all duration-300 inline-flex items-center">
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
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-blue-600 via-cyan-700 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Grow Your<br />Business Online?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join 400+ businesses who have accelerated their growth with Help Me Buddy. 
            Let's create a winning digital marketing strategy!
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">400+</div>
              <div className="text-sm text-blue-100">Active Clients</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">5.2x</div>
              <div className="text-sm text-blue-100">Average ROI</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm text-blue-100">Support Available</div>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="/contact" className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center text-lg">
              Get Free Strategy Call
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
    </main>
  )
}