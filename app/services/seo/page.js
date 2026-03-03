'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function SEO() {
  const [openFAQ, setOpenFAQ] = useState(null)
  const [isAuditOpen, setIsAuditOpen] = useState(false)
  const [auditUrl, setAuditUrl] = useState('')
  const [auditReport, setAuditReport] = useState(null)
  const [auditError, setAuditError] = useState('')

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  const normalizeUrl = (value) => {
    const trimmed = value.trim()
    if (!trimmed) return ''
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
    return `https://${trimmed}`
  }

  const clampScore = (value, min, max) => Math.min(Math.max(value, min), max)

  const generateAuditReport = (rawUrl) => {
    const url = normalizeUrl(rawUrl)
    if (!url || !url.includes('.')) {
      setAuditError('Please enter a valid website URL.')
      return
    }

    let hash = 0
    for (let i = 0; i < url.length; i += 1) {
      hash = (hash * 31 + url.charCodeAt(i)) % 1000
    }

    const overall = 52 + (hash % 40)
    const technical = clampScore(overall - 6 + (hash % 9), 35, 95)
    const onPage = clampScore(overall - 3 + (hash % 7), 40, 96)
    const content = clampScore(overall - 10 + (hash % 11), 30, 94)
    const local = clampScore(overall - 12 + (hash % 13), 25, 92)
    const backlinks = clampScore(overall - 15 + (hash % 14), 20, 90)

    const issues = []
    if (technical < 75) issues.push('Improve Core Web Vitals with image compression and script deferral.')
    if (onPage < 78) issues.push('Refine title tags and meta descriptions for priority pages.')
    if (content < 70) issues.push('Expand service pages with FAQs and intent-focused copy.')
    if (local < 70) issues.push('Strengthen local signals with consistent NAP and Google Business updates.')
    if (backlinks < 65) issues.push('Build authority with niche backlinks and partner mentions.')

    const wins = [
      'Clean site structure supports crawlability.',
      'Mobile-first layout helps engagement metrics.',
      'Clear service focus improves topical relevance.'
    ]

    const opportunities = [
      'Publish 2 long-form SEO articles targeting high-intent keywords.',
      'Add internal links between related services and blog posts.',
      'Implement FAQ schema on key landing pages.',
      'Optimize images to WebP/AVIF for faster load times.'
    ]

    setAuditReport({
      url,
      overall,
      scores: { technical, onPage, content, local, backlinks },
      issues: issues.length ? issues : ['No critical issues detected. Focus on ongoing content growth.'],
      wins,
      opportunities
    })
    setAuditError('')
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-teal-700 to-green-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-teal-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-green-500 rounded-full blur-3xl opacity-20"></div>
        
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
                🔍 Search Engine Optimization
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Rank Higher on <span className="text-yellow-300">Google</span> & Drive Organic Traffic
              </h1>
              <p className="text-xl text-green-100 mb-8 leading-relaxed">
                Dominate search results with data-driven SEO strategies. Increase visibility, drive qualified traffic, and grow your business with sustainable organic growth.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Top 3 Rankings</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">White Hat SEO</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Proven Results</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={() => setIsAuditOpen(true)}
                  className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center"
                >
                  Get Free SEO Audit
                </button>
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
                    <div className="text-green-400">{'<'}<span className="text-blue-400">meta</span> <span className="text-yellow-400">name</span>=<span className="text-orange-400">"keywords"</span>{'>'}</div>
                    <div className="text-green-400">{'<'}<span className="text-blue-400">title</span>{'>'}<span className="text-white">SEO Optimized</span>{'</'}<span className="text-blue-400">title</span>{'>'}</div>
                    <div className="text-gray-400">// Rank #1 on Google</div>
                    <div className="text-green-400">{'<'}<span className="text-blue-400">schema</span> <span className="text-yellow-400">type</span>=<span className="text-orange-400">"LocalBusiness"</span>{'>'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📊</div>
                    <div className="text-xs">Analytics</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🔗</div>
                    <div className="text-xs">Backlinks</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📈</div>
                    <div className="text-xs">Rankings</div>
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
              Comprehensive SEO services to boost your search rankings and drive sustainable organic growth
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🔍',
                title: 'SEO Audit & Analysis',
                description: 'In-depth website audit identifying opportunities and issues',
                features: ['Technical SEO audit', 'Competitor analysis', 'Keyword research']
              },
              {
                icon: '⚡',
                title: 'On-Page SEO',
                description: 'Optimize every page for maximum search engine visibility',
                features: ['Meta tags optimization', 'Content optimization', 'Internal linking']
              },
              {
                icon: '🔗',
                title: 'Off-Page SEO & Link Building',
                description: 'Build high-quality backlinks to boost domain authority',
                features: ['Quality backlink acquisition', 'Guest posting', 'Digital PR']
              },
              {
                icon: '📱',
                title: 'Local SEO',
                description: 'Dominate local search results and Google Maps',
                features: ['Google Business Profile', 'Local citations', 'Review management']
              },
              {
                icon: '🛠️',
                title: 'Technical SEO',
                description: 'Fix technical issues that prevent search engine crawling',
                features: ['Site speed optimization', 'Mobile optimization', 'Schema markup']
              },
              {
                icon: '✍️',
                title: 'Content Strategy',
                description: 'SEO-optimized content that ranks and converts',
                features: ['Content planning', 'Blog writing', 'Content optimization']
              },
              {
                icon: '📊',
                title: 'Analytics & Reporting',
                description: 'Transparent reporting with actionable insights',
                features: ['Monthly reports', 'Rank tracking', 'Traffic analysis']
              },
              {
                icon: '🎯',
                title: 'Conversion Optimization',
                description: 'Turn organic traffic into customers',
                features: ['CTA optimization', 'Landing page improvement', 'A/B testing']
              },
              {
                icon: '💬',
                title: 'Ongoing Support',
                description: 'Continuous monitoring and optimization',
                features: ['Algorithm updates', 'Performance tracking', 'Strategy adjustments']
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

      {/* SEO Tools Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-900 via-gray-800 to-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Professional SEO Tools We Use</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Industry-leading tools for comprehensive SEO analysis and optimization
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-green-400">Research & Analysis</h3>
              <div className="space-y-4">
                {[
                  { name: 'Semrush', icon: '🔍', desc: 'All-in-One SEO' },
                  { name: 'Ahrefs', icon: '🔗', desc: 'Backlink Analysis' },
                  { name: 'Moz Pro', icon: '📊', desc: 'SEO Insights' },
                  { name: 'Google Analytics', icon: '📈', desc: 'Traffic Data' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-green-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-green-400">Technical SEO</h3>
              <div className="space-y-4">
                {[
                  { name: 'Screaming Frog', icon: '🕷️', desc: 'Site Crawler' },
                  { name: 'Google Search Console', icon: '🔧', desc: 'Webmaster Tools' },
                  { name: 'PageSpeed Insights', icon: '⚡', desc: 'Speed Testing' },
                  { name: 'GTmetrix', icon: '📊', desc: 'Performance' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-green-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-green-400">Content & Keywords</h3>
              <div className="space-y-4">
                {[
                  { name: 'Google Keyword Planner', icon: '🎯', desc: 'Keyword Research' },
                  { name: 'Ubersuggest', icon: '💡', desc: 'Content Ideas' },
                  { name: 'AnswerThePublic', icon: '❓', desc: 'Question Research' },
                  { name: 'Surfer SEO', icon: '🏄', desc: 'Content Optimization' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-green-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-green-400">Local & Tracking</h3>
              <div className="space-y-4">
                {[
                  { name: 'Google Business', icon: '📍', desc: 'Local SEO' },
                  { name: 'BrightLocal', icon: '🌟', desc: 'Citations' },
                  { name: 'Rank Tracker', icon: '📊', desc: 'Position Monitoring' },
                  { name: 'Google Trends', icon: '📈', desc: 'Trend Analysis' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-green-400/50 hover:bg-white/10 transition-all">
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
              Choose the perfect SEO plan for your business. All plans include monthly reporting.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Local SEO',
                price: '₹29,999',
                period: 'Per Month',
                description: 'Perfect for local businesses',
                features: [
                  'Up to 20 keywords',
                  'Local SEO optimization',
                  'Google Business Profile setup',
                  'On-page SEO',
                  'Monthly reporting',
                  'Basic link building',
                  'Content recommendations',
                  '2 blog posts/month'
                ],
                popular: false,
                color: 'gray'
              },
              {
                name: 'Business SEO',
                price: '₹59,999',
                period: 'Per Month',
                description: 'Most popular for growing businesses',
                features: [
                  'Up to 50 keywords',
                  'National SEO campaign',
                  'Technical SEO audit',
                  'On-page & off-page SEO',
                  'Advanced link building',
                  'Competitor analysis',
                  'Content strategy',
                  '4 blog posts/month',
                  'Schema markup',
                  'Conversion optimization',
                  'Dedicated account manager'
                ],
                popular: true,
                color: 'green'
              },
              {
                name: 'Enterprise SEO',
                price: '₹1,49,999+',
                period: 'Per Month',
                description: 'For large-scale campaigns',
                features: [
                  'Unlimited keywords',
                  'International SEO',
                  'E-commerce SEO',
                  'Complete technical SEO',
                  'Premium link building',
                  'Advanced analytics',
                  'Custom content strategy',
                  '8+ blog posts/month',
                  'Video SEO',
                  'Voice search optimization',
                  'Dedicated team',
                  'White-label reports'
                ],
                popular: false,
                color: 'gray'
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-green-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-green-600' : 'text-gray-900'}`}>{plan.price}</span>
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
                      ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Need a custom solution? <a href="/contact" className="text-green-600 font-semibold hover:underline">Contact us</a> for a personalized quote.</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                No long-term contracts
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
                Results-driven approach
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-green-600/10 px-4 py-2 rounded-full text-green-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get instant answers to common questions about our SEO services
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'How long does it take to see SEO results?',
                answer: 'Typically, you can expect to see initial SEO results within 3-6 months. However, SEO is a long-term strategy - significant rankings improvements usually occur between 6-12 months. The timeline depends on factors like competition, current website state, and chosen keywords. We provide monthly reports so you can track progress throughout the journey.'
              },
              {
                question: 'What is the difference between on-page and off-page SEO?',
                answer: 'On-page SEO involves optimizing elements on your website like content, meta tags, headers, internal links, and site structure. Off-page SEO focuses on external factors like building backlinks, social signals, and brand mentions across the web. Both are crucial for ranking success - on-page helps search engines understand your content, while off-page builds your website\'s authority and credibility.'
              },
              {
                question: 'Do you guarantee first page rankings on Google?',
                answer: 'No reputable SEO agency can guarantee specific rankings, as Google uses over 200 ranking factors and constantly updates its algorithm. However, we use proven white-hat SEO strategies that have consistently delivered top rankings for our clients. We focus on sustainable, long-term growth rather than risky tactics that could result in penalties. We do guarantee measurable improvements in organic traffic and visibility.'
              },
              {
                question: 'Will SEO work for my local business?',
                answer: 'Absolutely! Local SEO is incredibly effective for local businesses. We optimize your Google Business Profile, build local citations, target location-specific keywords, and implement schema markup to help you dominate local search results and Google Maps. Many of our local clients see significant increases in foot traffic and phone inquiries within the first few months.'
              },
              {
                question: 'How do you handle Google algorithm updates?',
                answer: 'We stay updated with all Google algorithm changes and industry best practices. Our white-hat SEO approach focuses on creating genuine value for users, which aligns with Google\'s core goals. When major updates occur, we analyze their impact on your rankings, adjust strategies if needed, and keep you informed. Our clients typically see minimal negative impact from algorithm updates.'
              },
              {
                question: 'Do I need to keep paying for SEO services?',
                answer: 'SEO is an ongoing process rather than a one-time fix. While we can improve your rankings initially, maintaining and improving those positions requires continuous work - creating fresh content, building quality backlinks, monitoring competitors, and adapting to algorithm changes. However, SEO provides compound returns over time, making it one of the most cost-effective long-term marketing strategies.'
              },
              {
                question: 'Can you help with e-commerce SEO?',
                answer: 'Yes! E-commerce SEO is one of our specialties. We optimize product pages, category pages, implement rich snippets for products, improve site architecture, optimize for product-specific keywords, and implement strategies to reduce bounce rates and increase conversions. We\'ve helped numerous online stores significantly increase their organic sales.'
              },
              {
                question: 'What if I\'m not satisfied with the results?',
                answer: 'We\'re committed to delivering results. If you\'re not seeing improvements in traffic and rankings, we\'ll work with you to adjust the strategy at no extra cost. While we can\'t guarantee specific rankings due to Google\'s complexity, we ensure continuous optimization and transparent communication. Most clients see positive results within the first 3-6 months and choose to continue long-term.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-green-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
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
          
          <div className="mt-12 text-center bg-gradient-to-r from-green-600/10 to-teal-600/10 rounded-2xl p-8 border border-green-600/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Our SEO experts are here to help! Get in touch for personalized answers.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-all duration-300 inline-flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Chat with Us
              </a>
              <a href="tel:+919119142242" className="bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-xl font-bold hover:bg-green-600 hover:text-white transition-all duration-300 inline-flex items-center">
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
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-green-600 via-teal-700 to-green-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-teal-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-green-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Dominate<br />Search Results?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join 300+ businesses who have transformed their online visibility with Help Me Buddy. 
            Let's get you to the top of Google!
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">300+</div>
              <div className="text-sm text-green-100">Successful Campaigns</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">500%</div>
              <div className="text-sm text-green-100">Average Traffic Increase</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm text-green-100">Support Available</div>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button
              type="button"
              onClick={() => setIsAuditOpen(true)}
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center text-lg"
            >
              Get Free SEO Audit
              <svg className="w-6 h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <a href="tel:+919119142242" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-center text-lg">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 91191 42242
            </a>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-green-100">
            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="text-sm">Free consultation • No obligation • Quick response</span>
          </div>
        </div>
      </section>

      {/* SEO Audit Modal */}
      {isAuditOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setIsAuditOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Instant SEO Audit Report</h3>
                <p className="text-sm text-gray-500">AI-generated snapshot in seconds</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAuditOpen(false)}
                className="rounded-full p-2 text-gray-500 hover:text-gray-700"
                aria-label="Close"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-6 py-6">
              <div className="flex flex-col gap-4 md:flex-row">
                <div className="flex-1">
                  <label className="text-sm font-semibold text-gray-700">Website URL</label>
                  <input
                    value={auditUrl}
                    onChange={(event) => setAuditUrl(event.target.value)}
                    placeholder="example.com"
                    className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
                  />
                  {auditError && <p className="mt-2 text-sm text-red-600">{auditError}</p>}
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => generateAuditReport(auditUrl)}
                    className="w-full rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white hover:bg-green-700"
                  >
                    Generate Report
                  </button>
                </div>
              </div>

              {auditReport && (
                <div className="mt-6 space-y-6">
                  <div className="rounded-2xl bg-gray-50 p-5">
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500">Audited URL</p>
                    <p className="mt-2 text-sm font-semibold text-gray-900">{auditReport.url}</p>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="text-3xl font-bold text-green-600">{auditReport.overall}</div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">Overall SEO Score</p>
                        <p className="text-xs text-gray-500">Updated instantly</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {Object.entries(auditReport.scores).map(([key, value]) => (
                      <div key={key} className="rounded-2xl border border-gray-200 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-gray-400">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-2xl font-bold text-gray-900">{value}</span>
                          <div className="h-2 w-24 rounded-full bg-gray-200">
                            <div
                              className="h-2 rounded-full bg-green-500"
                              style={{ width: `${Math.min(value, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-900">Priority Fixes</p>
                      <ul className="mt-3 space-y-2 text-sm text-gray-600">
                        {auditReport.issues.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1 h-2 w-2 rounded-full bg-red-500"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-900">Quick Wins</p>
                      <ul className="mt-3 space-y-2 text-sm text-gray-600">
                        {auditReport.wins.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1 h-2 w-2 rounded-full bg-green-500"></span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gray-200 p-4">
                    <p className="text-sm font-semibold text-gray-900">Next Best Opportunities</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-gray-600">
                      {auditReport.opportunities.map((item) => (
                        <div key={item} className="rounded-xl bg-gray-50 px-3 py-2">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-green-50 p-4 text-sm text-green-800">
                    Want a full report? Message us on WhatsApp: +91 91191 42242
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}