'use client';
import Link from 'next/link';

export default function ClinicsLabs() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-blue-700 to-blue-900 text-white py-20 px-4 sm:px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <Link href="/industries" className="inline-flex items-center text-white/80 hover:text-white mb-8 transition-colors group">
            <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Industries
          </Link>
          
          <div className="text-center">
            <div className="text-6xl mb-6">🏥</div>
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              Digital Solutions for <span className="text-yellow-300">Clinics & Labs</span>
            </h1>
            <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Streamline patient management, enhance online presence, and grow your healthcare practice with our specialized IT solutions
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/contact" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
                Get Free Consultation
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Challenges Faced by Clinics & Labs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand the unique challenges healthcare providers face in the digital age
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '📅',
                title: 'Manual Appointment Management',
                description: 'Time-consuming phone bookings, scheduling conflicts, and missed appointments'
              },
              {
                icon: '📋',
                title: 'Patient Record Management',
                description: 'Difficulty managing patient records, prescriptions, and medical history digitally'
              },
              {
                icon: '🔍',
                title: 'Low Online Visibility',
                description: 'Patients struggle to find your clinic online when searching for healthcare services'
              },
              {
                icon: '💬',
                title: 'Poor Communication',
                description: 'Inefficient patient communication for reports, follow-ups, and health updates'
              },
              {
                icon: '📱',
                title: 'Lack of Mobile Access',
                description: 'No mobile app for patients to book appointments or access reports on-the-go'
              },
              {
                icon: '💳',
                title: 'Payment Processing',
                description: 'Manual billing and payment collection leading to delayed payments'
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
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Healthcare IT Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive digital solutions designed specifically for clinics, labs, and healthcare providers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: '🌐',
                title: 'Professional Medical Website',
                features: [
                  'Mobile-responsive healthcare website',
                  'Online appointment booking system',
                  'Doctor profiles and specializations',
                  'Patient testimonials and reviews',
                  'Health blog and resources',
                  'Contact forms and location maps'
                ]
              },
              {
                icon: '📱',
                title: 'Patient Management App',
                features: [
                  'Online appointment booking',
                  'Digital patient records access',
                  'Prescription and report downloads',
                  'Appointment reminders via SMS/Email',
                  'Video consultation integration',
                  'Online payment gateway'
                ]
              },
              {
                icon: '🔍',
                title: 'Healthcare SEO & Marketing',
                features: [
                  'Local SEO for clinic visibility',
                  'Google My Business optimization',
                  'Health content marketing',
                  'Social media management',
                  'Patient review management',
                  'Google Ads campaigns'
                ]
              },
              {
                icon: '⚙️',
                title: 'Practice Management Software',
                features: [
                  'Patient database management',
                  'Billing and invoicing system',
                  'Inventory management for labs',
                  'Staff scheduling system',
                  'Reports and analytics dashboard',
                  'EMR/EHR integration'
                ]
              }
            ].map((solution, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100">
                <div className="text-5xl mb-4">{solution.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h3>
                <ul className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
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

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-gradient-to-br from-gray-900 via-gray-800 to-charcoal text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Benefits of Digital Transformation</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how our healthcare IT solutions can transform your practice
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '📈', title: '50% More Bookings', description: 'Online appointment system increases patient bookings' },
              { icon: '⏰', title: 'Save 10 Hours/Week', description: 'Automated scheduling saves staff time' },
              { icon: '⭐', title: 'Better Patient Experience', description: 'Digital services improve patient satisfaction' },
              { icon: '💰', title: 'Increase Revenue', description: 'More patients and efficient operations boost income' }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10">
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-10 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Modernize Your Healthcare Practice?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Get a free consultation and discover how we can help your clinic or lab grow digitally
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="/contact" className="bg-white text-primary px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-all">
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
