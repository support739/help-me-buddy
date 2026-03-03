'use client';
import Link from 'next/link'
import { useState } from 'react'

export default function AppDevelopment() {
  const [openFAQ, setOpenFAQ] = useState(null)

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-indigo-700 to-purple-900 text-white py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
        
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
                📱 Mobile App Development
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Native & <span className="text-yellow-300">Cross-Platform</span> Mobile Apps
              </h1>
              <p className="text-xl text-purple-100 mb-8 leading-relaxed">
                Build powerful mobile applications for iOS and Android. User-centric design with cutting-edge features to engage users and drive business growth.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">iOS & Android</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm font-semibold">4.8+ App Rating</span>
                </div>
                <div className="flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <svg className="w-5 h-5 mr-2 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-semibold">Secure & Scalable</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <a href="#pricing" className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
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
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="text-xs text-gray-400">12:34 PM</div>
                  </div>
                  <div className="space-y-3 font-mono text-sm">
                    <div className="text-green-400">import <span className="text-blue-400">React</span> from <span className="text-orange-400">'react'</span></div>
                    <div className="text-purple-400">const <span className="text-blue-400">App</span> = () {'=>'} {'{'}</div>
                    <div className="text-gray-400 ml-4">// Native Performance</div>
                    <div className="text-purple-400 ml-4">return <span className="text-green-400">{'<View>'}</span></div>
                    <div className="text-purple-400">{'}'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">📱</div>
                    <div className="text-xs">React Native</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🍎</div>
                    <div className="text-xs">Swift</div>
                  </div>
                  <div className="bg-white/5 p-3 rounded-lg text-center">
                    <div className="text-2xl mb-1">🤖</div>
                    <div className="text-xs">Kotlin</div>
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
              Complete mobile app development with everything you need to succeed in the app stores
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '🎨',
                title: 'UI/UX Design',
                description: 'Beautiful, intuitive interfaces optimized for mobile interactions',
                features: ['User flow mapping', 'Wireframes & prototypes', 'Platform-specific design']
              },
              {
                icon: '⚡',
                title: 'Native Performance',
                description: 'Lightning-fast apps with smooth animations and transitions',
                features: ['Optimized code', '60 FPS animations', 'Minimal battery drain']
              },
              {
                icon: '📱',
                title: 'Cross-Platform Development',
                description: 'Single codebase for iOS and Android with React Native',
                features: ['Code reusability', 'Faster development', 'Consistent experience']
              },
              {
                icon: '🔔',
                title: 'Push Notifications',
                description: 'Engage users with timely, personalized notifications',
                features: ['Firebase integration', 'Segmented messaging', 'Analytics tracking']
              },
              {
                icon: '🔒',
                title: 'Security & Authentication',
                description: 'Enterprise-grade security with biometric authentication',
                features: ['Face ID / Touch ID', 'JWT authentication', 'Data encryption']
              },
              {
                icon: '💳',
                title: 'Payment Integration',
                description: 'Seamless payment processing with multiple gateways',
                features: ['Razorpay, Stripe, PayPal', 'Wallet integration', 'Subscription billing']
              },
              {
                icon: '📊',
                title: 'Analytics & Tracking',
                description: 'Comprehensive user behavior tracking and insights',
                features: ['Firebase Analytics', 'Custom events', 'Conversion tracking']
              },
              {
                icon: '🚀',
                title: 'App Store Deployment',
                description: 'Complete app store submission and optimization',
                features: ['App Store submission', 'Play Store listing', 'ASO optimization']
              },
              {
                icon: '💬',
                title: '6 Months Support',
                description: 'Extended support and maintenance included',
                features: ['Bug fixes', 'Feature updates', 'Technical support']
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
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Mobile Technology Stack</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Industry-leading technologies for building scalable mobile applications
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-purple-400">Native iOS</h3>
              <div className="space-y-4">
                {[
                  { name: 'Swift', icon: '🍎', desc: 'iOS Development' },
                  { name: 'SwiftUI', icon: '📱', desc: 'Modern UI' },
                  { name: 'UIKit', icon: '🎨', desc: 'UI Framework' },
                  { name: 'Xcode', icon: '🛠️', desc: 'IDE' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-purple-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-purple-400">Native Android</h3>
              <div className="space-y-4">
                {[
                  { name: 'Kotlin', icon: '🤖', desc: 'Android Dev' },
                  { name: 'Jetpack Compose', icon: '📱', desc: 'Modern UI' },
                  { name: 'Android Studio', icon: '🛠️', desc: 'IDE' },
                  { name: 'Material Design', icon: '🎨', desc: 'Design System' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-purple-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-purple-400">Cross-Platform</h3>
              <div className="space-y-4">
                {[
                  { name: 'React Native', icon: '⚛️', desc: 'Cross-Platform' },
                  { name: 'Flutter', icon: '💙', desc: 'Google SDK' },
                  { name: 'Expo', icon: '📦', desc: 'Dev Tools' },
                  { name: 'TypeScript', icon: '📘', desc: 'Type Safety' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-purple-400/50 hover:bg-white/10 transition-all">
                    <div className="text-3xl mb-2">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                    <div className="text-xs text-gray-400">{tech.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-bold mb-6 text-purple-400">Backend & Cloud</h3>
              <div className="space-y-4">
                {[
                  { name: 'Firebase', icon: '🔥', desc: 'BaaS Platform' },
                  { name: 'AWS', icon: '☁️', desc: 'Cloud Services' },
                  { name: 'Node.js API', icon: '🟢', desc: 'Backend' },
                  { name: 'MongoDB', icon: '🍃', desc: 'Database' }
                ].map((tech, index) => (
                  <div key={index} className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/10 hover:border-purple-400/50 hover:bg-white/10 transition-all">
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
              Choose the perfect plan for your mobile app needs. All plans include 6 months free support.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter App',
                price: '₹1,50,000',
                period: 'One-time',
                description: 'Perfect for MVPs and simple apps',
                features: [
                  'Single platform (iOS or Android)',
                  'Up to 8 screens',
                  'Basic UI/UX design',
                  'API integration',
                  'Push notifications',
                  'Basic analytics',
                  'App Store submission',
                  '6 months support',
                  '2 rounds of revisions'
                ],
                popular: false,
                color: 'gray'
              },
              {
                name: 'Professional App',
                price: '₹3,00,000',
                period: 'One-time',
                description: 'Most popular for feature-rich apps',
                features: [
                  'Both iOS & Android (React Native)',
                  'Up to 15 screens',
                  'Custom UI/UX design',
                  'Backend development',
                  'User authentication',
                  'Payment gateway integration',
                  'Advanced features & animations',
                  'Push notifications',
                  'Analytics dashboard',
                  'App Store Optimization',
                  '6 months support',
                  '3 rounds of revisions'
                ],
                popular: true,
                color: 'purple'
              },
              {
                name: 'Enterprise App',
                price: '₹6,00,000+',
                period: 'Custom',
                description: 'For complex, large-scale apps',
                features: [
                  'Native iOS & Android apps',
                  'Unlimited screens',
                  'Advanced custom features',
                  'Complex backend architecture',
                  'Third-party integrations',
                  'Real-time features',
                  'Advanced security',
                  'Admin panel',
                  'Multi-language support',
                  'Dedicated project manager',
                  '12 months support',
                  'Unlimited revisions'
                ],
                popular: false,
                color: 'gray'
              }
            ].map((plan, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-xl ${plan.popular ? 'ring-4 ring-purple-600 transform scale-105' : 'border-2 border-gray-200'} p-8 hover:shadow-2xl transition-all duration-300`}>
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                  <div className="mb-2">
                    <span className={`text-5xl font-bold ${plan.popular ? 'text-purple-600' : 'text-gray-900'}`}>{plan.price}</span>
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
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg hover:shadow-xl' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">Need a custom solution? <a href="/contact" className="text-purple-600 font-semibold hover:underline">Contact us</a> for a personalized quote.</p>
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
            <div className="inline-block bg-purple-600/10 px-4 py-2 rounded-full text-purple-600 font-semibold mb-4">
              🤖 AI-Powered FAQs
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Get instant answers to common questions about our mobile app development services
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: 'How long does it take to develop a mobile app?',
                answer: 'Typically, a standard mobile app takes 3-6 months from start to launch. This includes planning, design, development, testing, and app store submission. Simple apps may take 2-3 months, while complex enterprise apps can take 6-12 months. We provide a detailed timeline during our initial consultation based on your specific requirements and feature set.'
              },
              {
                question: 'Should I build a native app or use cross-platform development?',
                answer: 'It depends on your needs. Native apps (Swift/Kotlin) offer the best performance and access to all device features, ideal for complex apps. Cross-platform (React Native/Flutter) is cost-effective, faster to develop, and maintains a single codebase for both platforms. We recommend cross-platform for most business apps and native for performance-critical or platform-specific features.'
              },
              {
                question: 'Do you handle app store submission and approval?',
                answer: 'Yes! We handle the complete app store submission process for both Apple App Store and Google Play Store. This includes creating developer accounts (if needed), preparing app metadata, screenshots, descriptions, and handling the review process. We also provide App Store Optimization (ASO) to improve your app\'s visibility and downloads.'
              },
              {
                question: 'Can you integrate payment gateways in the app?',
                answer: 'Absolutely! We integrate popular payment gateways like Razorpay, Stripe, PayPal, and UPI for Indian payments. We handle secure payment processing, subscription billing, in-app purchases, wallet integration, and PCI-DSS compliance. We ensure all transactions are encrypted and follow best security practices.'
              },
              {
                question: 'Will my app work offline?',
                answer: 'Yes, we can build offline functionality into your app. This includes local data storage, offline caching of content, and automatic sync when the internet connection is restored. The level of offline functionality depends on your app\'s requirements - some features may require an internet connection, while core functionality can work offline.'
              },
              {
                question: 'How do you ensure app security?',
                answer: 'We implement multiple security layers including data encryption (both at rest and in transit), secure authentication (JWT, OAuth, biometric), SSL pinning, code obfuscation, and regular security audits. We follow OWASP Mobile Security guidelines and ensure compliance with data protection regulations like GDPR.'
              },
              {
                question: 'What happens after the 6-month support period?',
                answer: 'After the initial 6-month support period, you can choose from our maintenance packages starting at ₹15,000/month. This includes bug fixes, OS updates compatibility, security patches, minor feature updates, and priority support. We also offer pay-as-you-go support at ₹2,500/hour for occasional updates.'
              },
              {
                question: 'Can you update my existing app or add new features?',
                answer: 'Yes! We offer app modernization, redesign, and feature enhancement services. We can work with your existing codebase or rebuild the app with modern technologies. We provide hourly rates (₹2,500-4,000/hour) for post-launch enhancements, or we can create a custom quote for larger feature additions or complete app overhauls.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 text-lg pr-8">{faq.question}</span>
                  <svg 
                    className={`w-6 h-6 text-purple-600 flex-shrink-0 transform transition-transform duration-300 ${openFAQ === index ? 'rotate-180' : ''}`}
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
          
          <div className="mt-12 text-center bg-gradient-to-r from-purple-600/10 to-indigo-600/10 rounded-2xl p-8 border border-purple-600/20">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h3>
            <p className="text-gray-600 mb-6">Our team is here to help! Get in touch with us for personalized answers.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-purple-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-700 transition-all duration-300 inline-flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Chat with Us
              </a>
              <a href="tel:+919119142242" className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-3 rounded-xl font-bold hover:bg-purple-600 hover:text-white transition-all duration-300 inline-flex items-center">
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
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-purple-600 via-indigo-700 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute top-10 left-10 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Build Your<br />Dream Mobile App?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join 200+ businesses who have transformed their mobile presence with Help Me Buddy. 
            Let's create an app your users will love!
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">200+</div>
              <div className="text-sm text-purple-100">Apps Launched</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">4.8+</div>
              <div className="text-sm text-purple-100">Average App Rating</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-xl border border-white/20">
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm text-purple-100">Support Available</div>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a href="/contact" className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center text-lg">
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
          
          <div className="flex items-center justify-center gap-2 text-purple-100">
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