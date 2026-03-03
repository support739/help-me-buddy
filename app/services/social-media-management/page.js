'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function SocialMediaManagement() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-rose-600 via-pink-600 to-rose-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-rose-500 rounded-full blur-3xl opacity-20"></div>
        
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
                📱 Social Media Management Services
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Grow Your Brand & <span className="text-yellow-300">Engage Your Audience</span> on Social Media
              </h1>
              <p className="text-xl text-rose-100 mb-8 leading-relaxed">
                Professional social media management to build your online presence, engage followers, and drive meaningful results across all platforms.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Multi-Platform</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">Daily Posting</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Proven Results</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-rose-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
                  View Pricing
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a href="/contact" className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300 border-2 border-white/30 inline-flex items-centers">
                  Get Free Consultation
                </a>
              </div>
            </div>
            
            <div className="relative animate-fade-in animate-delay-200">
              <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl">
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 mb-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between bg-pink-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Instagram Growth</span>
                      <span className="text-green-400 text-xs">+150%</span>
                    </div>
                    <div className="flex items-center justify-between bg-blue-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Engagement Rate</span>
                      <span className="text-green-400 text-xs">8.5%</span>
                    </div>
                    <div className="flex items-center justify-between bg-rose-500/20 p-3 rounded-lg">
                      <span className="text-sm font-semibold">Monthly Reach</span>
                      <span className="text-green-400 text-xs">500K+</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📸</div>
                    <div className="text-xs">Instagram</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">👍</div>
                    <div className="text-xs">Facebook</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🐦</div>
                    <div className="text-xs">Twitter</div>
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
              Comprehensive social media management to grow your online presence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '📅',
                title: 'Content Calendar',
                description: 'Strategic planning and scheduling of all your social posts',
                features: ['Monthly planning', 'Content themes', 'Optimal timing']
              },
              {
                icon: '🎨',
                title: 'Content Creation',
                description: 'Professional graphics, videos, and copy for every platform',
                features: ['Custom graphics', 'Video editing', 'Engaging captions']
              },
              {
                icon: '📱',
                title: 'Multi-Platform Management',
                description: 'Manage all your social accounts from one place',
                features: ['Facebook', 'Instagram', 'LinkedIn', 'Twitter', 'YouTube', 'TikTok']
              },
              {
                icon: '💬',
                title: 'Community Management',
                description: 'Engage with your audience and build relationships',
                features: ['Comment responses', 'Message management', 'Community building']
              },
              {
                icon: '📊',
                title: 'Analytics & Reporting',
                description: 'Track performance and optimize your strategy',
                features: ['Monthly reports', 'Growth metrics', 'Engagement analytics']
              },
              {
                icon: '🎯',
                title: 'Paid Ad Management',
                description: 'Strategic paid campaigns to accelerate growth',
                features: ['Ad creation', 'Targeting optimization', 'Budget management']
              },
              {
                icon: '🌟',
                title: 'Influencer Outreach',
                description: 'Connect with influencers to expand your reach',
                features: ['Influencer research', 'Partnership coordination', 'Campaign management']
              },
              {
                icon: '🔍',
                title: 'Social Listening',
                description: 'Monitor brand mentions and industry trends',
                features: ['Brand monitoring', 'Competitor tracking', 'Trend analysis']
              },
              {
                icon: '📈',
                title: 'Growth Strategy',
                description: 'Data-driven strategies to grow your following',
                features: ['Hashtag research', 'Growth tactics', 'A/B testing']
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
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Social Media Management Plans</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your social media goals
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter Plan',
                price: '₹19,999',
                period: 'Per Month',
                description: 'Perfect for small businesses starting out',
                features: [
                  '2 social platforms',
                  '12 posts per month (3/week)',
                  'Content creation & scheduling',
                  'Basic graphics design',
                  'Community management',
                  'Monthly performance report',
                  'Email support'
                ],
                popular: false
              },
              {
                name: 'Growth Plan',
                price: '₹39,999',
                period: 'Per Month',
                description: 'For businesses ready to scale',
                features: [
                  '4 social platforms',
                  '20 posts per month (5/week)',
                  'Professional content creation',
                  'Custom graphics & videos',
                  'Daily community engagement',
                  'Paid ad management (₹10K budget)',
                  'Hashtag research & optimization',
                  'Bi-weekly reports',
                  'Priority support'
                ],
                popular: true
              },
              {
                name: 'Enterprise Plan',
                price: '₹79,999',
                period: 'Per Month',
                description: 'Complete social media domination',
                features: [
                  'All major platforms',
                  '40+ posts per month (daily+)',
                  'Premium content production',
                  'Video content & stories',
                  '24/7 community management',
                  'Advanced paid campaigns',
                  'Influencer partnerships',
                  'Dedicated account manager',
                  'Weekly strategy calls',
                  'Real-time analytics'
                ],
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-rose-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-rose-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-rose-600' : 'text-gray-900'}`}>{plan.price}</span>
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
                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-lg hover:shadow-xl' 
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
            <div className="inline-block bg-rose-600/10 px-4 py-2 rounded-full text-rose-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get answers to common social media management questions
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'Which social media platforms do you manage?',
                answer: 'We manage all major social media platforms including Facebook, Instagram, Twitter, LinkedIn, YouTube, TikTok, and Pinterest. We recommend focusing on platforms where your target audience is most active. Our team has expertise across all platforms and can advise on the best strategy for your business.'
              },
              {
                question: 'Do you create all the content or do we need to provide it?',
                answer: 'We create all content in-house including graphics, videos, captions, and hashtags. However, we welcome any brand assets, photos, or content ideas you want to share. We work collaboratively to ensure all content aligns with your brand voice and goals while maintaining a consistent posting schedule.'
              },
              {
                question: 'How often will you post on my social media accounts?',
                answer: 'Posting frequency depends on your plan. Starter plan includes 12 posts/month (3 per week), Growth plan offers 20 posts/month (5 per week), and Enterprise plan provides 40+ posts/month (daily posting plus stories). We determine optimal posting times based on your audience engagement data.'
              },
              {
                question: 'Will we own the content you create?',
                answer: 'Yes, you retain full ownership of all content created for your accounts. All graphics, videos, and written content become your intellectual property. We also provide content files for your records and future use. You can use the content across any marketing channels beyond social media.'
              },
              {
                question: 'How do you measure social media success?',
                answer: 'We track key metrics including follower growth, engagement rate (likes, comments, shares), reach, impressions, click-through rates, and conversions. Monthly reports show these metrics along with insights and recommendations. We focus on metrics that align with your business goals whether that is brand awareness, website traffic, or lead generation.'
              },
              {
                question: 'Can you help with paid social media advertising?',
                answer: 'Yes! Growth and Enterprise plans include paid ad management. We create and optimize campaigns across Facebook, Instagram, LinkedIn, and other platforms. This includes ad creative, audience targeting, budget optimization, and performance tracking. We have experience running successful campaigns across industries with proven ROI.'
              },
              {
                question: 'What if I need to approve content before it goes live?',
                answer: 'Absolutely! We provide a content approval process if requested. You will receive content calendars in advance (typically 1-2 weeks) for review and approval via email or project management tools. We are flexible with approval workflows and can accommodate urgent changes or adjustments based on your feedback.'
              },
              {
                question: 'How quickly will I see results?',
                answer: 'Initial results like increased posting consistency and engagement can be seen within 2-4 weeks. Significant follower growth typically takes 2-3 months of consistent effort. Long-term success in 6+ months shows substantial growth in brand awareness and community engagement. Social media is a marathon, not a sprint, but we provide quick wins along the way.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-rose-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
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
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-rose-600 via-pink-600 to-rose-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Dominate<br />Social Media?
          </h2>
          <p className="text-xl text-rose-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Let us help you build a thriving social media presence that drives real business results!
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-white text-rose-600 px-10 py-5 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
              Get Free Consultation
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