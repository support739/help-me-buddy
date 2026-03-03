
'use client';
import { useState } from 'react';
import Head from 'next/head';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('');

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      setFormStatus('success');
      setIsSubmitting(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <>
      <Head>
        <title>Contact Us for Website Development, IT Solutions, Services & Support | Help Me Buddy IT Pvt Ltd</title>
        <meta
          name="description"
          content="Contact Help Me Buddy IT Pvt Ltd for website development, IT solutions, digital marketing, and support services. We offer expert web development, business solutions, and ongoing support for your website and IT needs."
        />
        {/* Facebook Open Graph Meta Tags */}
        <meta property="og:title" content="Contact Us for Website Development, IT Solutions, Services & Support | Help Me Buddy IT Pvt Ltd" />
        <meta property="og:description" content="Contact Help Me Buddy IT Pvt Ltd for website development, IT solutions, digital marketing, and support services. We offer expert web development, business solutions, and ongoing support for your website and IT needs." />
        <meta property="og:image" content="https://helpmebuddy.in/assets/optimized/contact-og-image.png" />
        <meta property="og:url" content="https://helpmebuddy.in/contact" />
        {/* Twitter Meta Tags */}
        <meta name="twitter:title" content="Contact Us for Website Development, IT Solutions, Services & Support | Help Me Buddy IT Pvt Ltd" />
        <meta name="twitter:description" content="Contact Help Me Buddy IT Pvt Ltd for website development, IT solutions, digital marketing, and support services. We offer expert web development, business solutions, and ongoing support for your website and IT needs." />
        <meta name="twitter:image" content="https://helpmebuddy.in/assets/optimized/contact-og-image.png" />
        <meta name="twitter:url" content="https://helpmebuddy.in/contact" />
        <meta name="twitter:card" content="summary" />
      </Head>
      <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 px-6 sm:py-28">
          {/* Background decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-blue-400 opacity-10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 bg-primary bg-opacity-10 rounded-full border border-primary border-opacity-20">
              <p className="text-primary font-semibold text-sm">🚀 Quick Response Team</p>
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold text-charcoal mb-6 leading-tight">
              Let's Build Something
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent"> Amazing</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Have a question or project in mind? Our team is ready to help you achieve your goals. Reach out to us today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>24/7 Response</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Expert Team</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Free Consultation</span>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              
              {/* Phone */}
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-primary hover:border-opacity-30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-2xl mb-3 text-charcoal">Call Us</h3>
                  <a href="tel:+919119142242" className="text-primary hover:text-blue-700 transition-colors font-semibold text-lg block mb-3">
                    +91 91191 42242
                  </a>
                  <p className="text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM IST</p>
                  <p className="text-sm text-gray-500 mt-3">Immediate response to your queries</p>
                </div>
              </div>

              {/* Email */}
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-primary hover:border-opacity-30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-primary rounded-xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-2xl mb-3 text-charcoal">Email Us</h3>
                  <span
                    className="text-primary hover:text-blue-700 transition-colors font-semibold text-lg break-all cursor-pointer block mb-3"
                    onClick={() => {
                      window.location.href =
                        'mailto:' + ['support','helpmebuddy.in'].join('@');
                    }}
                  >
                    {'support'}<span style={{ display: 'none' }}>-antispam-</span>{'@'}{'helpmebuddy.in'}
                  </span>
                  <p className="text-gray-600">Response within 24 hours</p>
                  <p className="text-sm text-gray-500 mt-3">Detailed inquiries welcome</p>
                </div>
              </div>

              {/* Address */}
              <div className="group relative bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-primary hover:border-opacity-30 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary opacity-0 group-hover:opacity-5 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-2xl mb-3 text-charcoal">Visit Us</h3>
                  <p className="text-gray-700 font-medium mb-3">
                    Help Me Buddy IT Pvt Ltd
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    204 - Radhaswami Sayujya, Road,<br />
                    opp. V C Patel School,<br />
                    Vallabh Vidyanagar, Anand,<br />
                    Gujarat 388120
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {/* WhatsApp CTA */}
              <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border-2 border-green-200 hover:border-green-400 transition-all duration-300 overflow-hidden group">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-green-200 opacity-20 rounded-full blur-2xl group-hover:opacity-30 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.2-5.027 5.97-5.027 10.45 0 3.585 1.487 6.982 4.074 9.404.529.485 1.196.921 2.021 1.191l-1.286-4.435.47-1.441c.366.88.942 1.635 1.653 2.193 1.977 1.528 4.564 1.682 5.857.35 1.293-1.332 1.141-3.919-.836-5.447-1.108-.855-2.492-.87-3.386-.025-.62.584-.825 1.075-1.26 2.386-.205.646-.759 2.197-1.021 3.007.932 1.625 2.51 2.87 4.3 3.346.704.18 1.452.191 2.188.039 1.02-.21 1.987-.75 2.745-1.51.758.76 1.725 1.3 2.745 1.51.736.152 1.484.141 2.188-.039 1.79-.476 3.368-1.721 4.3-3.346-.262-.81-.816-2.361-1.021-3.007-.435-1.311-.64-1.802-1.26-2.386-.894-.845-2.278-.83-3.386.025-1.977 1.528-2.129 4.115-.836 5.447 1.293 1.332 3.88 1.178 5.857-.35.711-.558 1.287-1.313 1.653-2.193l.47 1.441-1.286 4.435c.825-.27 1.492-.706 2.021-1.191 2.587-2.422 4.074-5.819 4.074-9.404 0-4.48-1.972-8.25-5.027-10.45a9.87 9.87 0 00-5.032-1.378"/>
                    </svg>
                    <span className="inline-block px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full">Fast</span>
                  </div>
                  <h4 className="text-xl font-bold text-charcoal mb-2">Chat on WhatsApp</h4>
                  <p className="text-gray-600 mb-4">Get instant response from our team</p>
                  <a 
                    href="https://wa.me/919119142242?text=Hi%20Help%20Me%20Buddy%20IT%20Team!" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.2-5.027 5.97-5.027 10.45 0 3.585 1.487 6.982 4.074 9.404.529.485 1.196.921 2.021 1.191l-1.286-4.435.47-1.441c.366.88.942 1.635 1.653 2.193 1.977 1.528 4.564 1.682 5.857.35 1.293-1.332 1.141-3.919-.836-5.447-1.108-.855-2.492-.87-3.386-.025-.62.584-.825 1.075-1.26 2.386-.205.646-.759 2.197-1.021 3.007.932 1.625 2.51 2.87 4.3 3.346.704.18 1.452.191 2.188.039 1.02-.21 1.987-.75 2.745-1.51.758.76 1.725 1.3 2.745 1.51.736.152 1.484.141 2.188-.039 1.79-.476 3.368-1.721 4.3-3.346-.262-.81-.816-2.361-1.021-3.007-.435-1.311-.64-1.802-1.26-2.386-.894-.845-2.278-.83-3.386.025-1.977 1.528-2.129 4.115-.836 5.447 1.293 1.332 3.88 1.178 5.857-.35.711-.558 1.287-1.313 1.653-2.193l.47 1.441-1.286 4.435c.825-.27 1.492-.706 2.021-1.191 2.587-2.422 4.074-5.819 4.074-9.404 0-4.48-1.972-8.25-5.027-10.45a9.87 9.87 0 00-5.032-1.378"/>
                    </svg>
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              {/* Schedule Meeting CTA */}
              <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 overflow-hidden group">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-200 opacity-20 rounded-full blur-2xl group-hover:opacity-30 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">Free</span>
                  </div>
                  <h4 className="text-xl font-bold text-charcoal mb-2">Book Free Consultation</h4>
                  <p className="text-gray-600 mb-4">Schedule a meeting with our experts</p>
                  <a 
                    href="#contact-form"
                    className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Schedule Now
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media & Trust Section */}
            <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-center mb-8 text-charcoal">Connect With Us</h3>
              <div className="flex justify-center gap-6 flex-wrap mb-8">
                
                {/* Facebook */}
                <a 
                  href="https://www.facebook.com/helpmebuddy.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-110"
                >
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a 
                  href="https://www.instagram.com/helpmebuddy.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-br from-purple-600 to-pink-500 p-4 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-110"
                >
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* LinkedIn */}
                <a 
                  href="https://www.linkedin.com/company/helpmebuddy" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-br from-blue-600 to-blue-700 p-4 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-110"
                >
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>

              </div>
              <div className="border-t pt-8">
                <div className="text-center">
                  <p className="text-gray-600 mb-4">Or reach out directly via email or phone</p>
                  <p className="text-sm text-gray-500">We're available to answer your questions and help you get started</p>
                </div>
              </div>
            </div>

          {/* Contact Form Section */}
          <div id="contact-form" className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-400 opacity-5 blur-3xl rounded-3xl"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-primary to-blue-600 p-10 sm:p-16 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl -mr-48 -mt-48"></div>
                <div className="relative z-10 text-center">
                  <h2 className="text-4xl sm:text-5xl font-bold mb-4">Let's Work Together</h2>
                  <p className="text-lg opacity-90 max-w-2xl mx-auto">
                    Tell us about your project and we'll provide a customized solution within 24 hours
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-10 sm:p-16">
                <div className="max-w-3xl mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-charcoal mb-3">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary focus:ring-opacity-10 transition-all outline-none font-medium"
                          placeholder="John Doe"
                        />
                        <svg className="absolute right-4 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    </div>

                    {/* Email Field */}
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-charcoal mb-3">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary focus:ring-opacity-10 transition-all outline-none font-medium"
                          placeholder="john@example.com"
                        />
                        <svg className="absolute right-4 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    {/* Phone Field */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-bold text-charcoal mb-3">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary focus:ring-opacity-10 transition-all outline-none font-medium"
                          placeholder="+91 98765 43210"
                        />
                        <svg className="absolute right-4 top-3.5 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                    </div>

                    {/* Service Field */}
                    <div>
                      <label htmlFor="service" className="block text-sm font-bold text-charcoal mb-3">
                        Service Interested In <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary focus:ring-opacity-10 transition-all outline-none font-medium appearance-none cursor-pointer"
                        >
                          <option value="">Select a service</option>
                          <option value="web-development">Web Development</option>
                          <option value="app-development">App Development</option>
                          <option value="graphics-designing">Graphics Designing</option>
                          <option value="digital-marketing">Digital Marketing</option>
                          <option value="seo">SEO Services</option>
                          <option value="social-media">Social Media Management</option>
                          <option value="website-optimization">Website Optimization</option>
                          <option value="website-maintenance">Website Maintenance</option>
                          <option value="it-consulting">IT Consulting</option>
                          <option value="internship">Internship Program</option>
                          <option value="other">Other</option>
                        </select>
                        <svg className="absolute right-4 top-3.5 w-5 h-5 text-gray-400 pointer-events-none" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="mb-8">
                    <label htmlFor="message" className="block text-sm font-bold text-charcoal mb-3">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <div className="relative group">
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="6"
                        className="w-full px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:border-primary focus:bg-white focus:ring-4 focus:ring-primary focus:ring-opacity-10 transition-all outline-none resize-none font-medium"
                        placeholder="Tell us about your project, requirements, and any specific details..."
                      ></textarea>
                      <svg className="absolute right-4 top-4 w-5 h-5 text-gray-400 group-focus-within:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                      </svg>
                    </div>
                  </div>

                  {/* Success Message */}
                  {formStatus === 'success' && (
                    <div className="mb-8 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-6 flex items-start gap-4 animate-in fade-in slide-in-from-top-4 duration-500">
                      <div className="flex-shrink-0">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-green-900 mb-1">Message Sent Successfully! 🎉</h4>
                        <p className="text-green-800">Thank you for contacting us. Our team will review your inquiry and get back to you within 24 hours.</p>
                      </div>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-gradient-to-r from-primary to-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          Send Message
                        </>
                      )}
                    </button>
                    <a 
                      href="https://wa.me/919119142242?text=Hi%20Help%20Me%20Buddy%20IT%20Team!" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.2-5.027 5.97-5.027 10.45 0 3.585 1.487 6.982 4.074 9.404.529.485 1.196.921 2.021 1.191l-1.286-4.435.47-1.441c.366.88.942 1.635 1.653 2.193 1.977 1.528 4.564 1.682 5.857.35 1.293-1.332 1.141-3.919-.836-5.447-1.108-.855-2.492-.87-3.386-.025-.62.584-.825 1.075-1.26 2.386-.205.646-.759 2.197-1.021 3.007.932 1.625 2.51 2.87 4.3 3.346.704.18 1.452.191 2.188.039 1.02-.21 1.987-.75 2.745-1.51.758.76 1.725 1.3 2.745 1.51.736.152 1.484.141 2.188-.039 1.79-.476 3.368-1.721 4.3-3.346-.262-.81-.816-2.361-1.021-3.007-.435-1.311-.64-1.802-1.26-2.386-.894-.845-2.278-.83-3.386.025-1.977 1.528-2.129 4.115-.836 5.447 1.293 1.332 3.88 1.178 5.857-.35.711-.558 1.287-1.313 1.653-2.193l.47 1.441-1.286 4.435c.825-.27 1.492-.706 2.021-1.191 2.587-2.422 4.074-5.819 4.074-9.404 0-4.48-1.972-8.25-5.027-10.45a9.87 9.87 0 00-5.032-1.378"/>
                      </svg>
                      Chat on WhatsApp
                    </a>
                  </div>

                  <p className="text-center text-gray-600 text-sm mt-6">
                    <span className="font-semibold">⭐ 500+</span> Happy Clients • <span className="font-semibold">🏆 ISO Certified</span> • <span className="font-semibold">⚡ Same Day Response</span>
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-charcoal mb-4">Find Us on the Map</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Located in Vallabh Vidyanagar, Gujarat. Visit our office or reach out to us online.
              </p>
            </div>
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-3xl overflow-hidden">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.5!2d72.9!3d22.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDMzJzAwLjAiTiA3MsKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="500"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                  className="w-full"
                ></iframe>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-20 mb-20">
            <div className="relative bg-gradient-to-r from-primary to-blue-600 rounded-3xl p-12 sm:p-16 text-white overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl -ml-40 -mb-40"></div>
              <div className="relative z-10 max-w-3xl mx-auto text-center">
                <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-lg opacity-90 mb-8">
                  Don't wait! Contact us today and let's discuss how we can transform your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="#contact-form"
                    className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Fill Out Form
                  </a>
                  <a 
                    href="tel:+919119142242"
                    className="border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      </main>
    </>
  )
}