
'use client';
import { useState } from 'react';
import Head from 'next/head';

export default function CertificateVerify() {
  const [certificateId, setCertificateId] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsVerifying(true);
    setError('');
    setVerificationResult(null);

    try {
      const response = await fetch(`/api/certificates/${encodeURIComponent(certificateId.trim())}`);
      
      if (response.ok) {
        const data = await response.json();
        setVerificationResult({
          valid: true,
          certificateId: data.certificateId,
          recipientName: data.recipientName,
          courseName: data.courseName,
          issueDate: data.issueDate,
          validUntil: data.validUntil,
          instructor: data.instructor,
          grade: data.grade,
          completionDate: data.completionDate
        });
      } else if (response.status === 404) {
        setError('Certificate not found. Please check the Certificate ID and try again.');
      } else {
        setError('An error occurred while verifying the certificate. Please try again.');
      }
    } catch (error) {
      console.error('Error verifying certificate:', error);
      setError('Unable to verify certificate. Please check your internet connection and try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <>
      <Head>
        <title>Certificate Verification | Help Me Buddy IT Pvt Ltd</title>
        <meta
          name="description"
          content="Verify the authenticity of certificates issued by Help Me Buddy IT Pvt Ltd. Enter your certificate ID to validate your credentials."
        />
      </Head>

      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <section 
          className="text-secondary px-4 py-24 relative overflow-hidden"
          style={{
            backgroundImage: 'linear-gradient(135deg, rgba(6, 115, 214, 0.95), rgba(26, 26, 26, 0.9)), url("/assets/optimized/photo-1522071820081-009f0129c71c-2.webp")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg animate-fade-in-up">
              Certificate Verification
            </h1>
            <p className="text-xl md:text-2xl mb-4 opacity-90 max-w-4xl mx-auto leading-relaxed">
              Verify the authenticity of certificates issued by Help Me Buddy IT
            </p>
            <p className="text-lg opacity-80 max-w-3xl mx-auto">
              Enter your certificate ID below to validate your credentials
            </p>
          </div>
        </section>

        {/* Verification Form Section */}
        <section className="py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white shadow-xl rounded-2xl p-8 md:p-12 border border-gray-100">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-3">
                  Verify Your Certificate
                </h2>
                <p className="text-gray-600">
                  Enter the unique certificate ID found on your certificate
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="certificateId" className="block text-sm font-semibold text-gray-700 mb-2">
                    Certificate ID *
                  </label>
                  <input
                    type="text"
                    id="certificateId"
                    name="certificateId"
                    value={certificateId}
                    onChange={(e) => setCertificateId(e.target.value)}
                    placeholder="Enter your certificate ID (e.g., HMB-2024-001)"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-gray-900"
                    required
                  />
                </div>

                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isVerifying}
                  className="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isVerifying ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Verifying...
                    </span>
                  ) : (
                    'Verify Certificate'
                  )}
                </button>
              </form>

              {/* Verification Result */}
              {verificationResult && (
                <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <svg className="w-8 h-8 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <h3 className="text-2xl font-bold text-green-800">Certificate Verified!</h3>
                  </div>
                  
                  <div className="space-y-3 text-gray-700">
                    <div className="flex border-b border-green-200 pb-2">
                      <span className="font-semibold w-40">Certificate ID:</span>
                      <span>{verificationResult.certificateId}</span>
                    </div>
                    <div className="flex border-b border-green-200 pb-2">
                      <span className="font-semibold w-40">Recipient Name:</span>
                      <span>{verificationResult.recipientName}</span>
                    </div>
                    <div className="flex border-b border-green-200 pb-2">
                      <span className="font-semibold w-40">Course Name:</span>
                      <span>{verificationResult.courseName}</span>
                    </div>
                    {verificationResult.instructor && (
                      <div className="flex border-b border-green-200 pb-2">
                        <span className="font-semibold w-40">Instructor:</span>
                        <span>{verificationResult.instructor}</span>
                      </div>
                    )}
                    {verificationResult.grade && (
                      <div className="flex border-b border-green-200 pb-2">
                        <span className="font-semibold w-40">Grade:</span>
                        <span>{verificationResult.grade}</span>
                      </div>
                    )}
                    <div className="flex border-b border-green-200 pb-2">
                      <span className="font-semibold w-40">Issue Date:</span>
                      <span>{verificationResult.issueDate}</span>
                    </div>
                    {verificationResult.completionDate && (
                      <div className="flex border-b border-green-200 pb-2">
                        <span className="font-semibold w-40">Completion Date:</span>
                        <span>{verificationResult.completionDate}</span>
                      </div>
                    )}
                    <div className="flex pb-2">
                      <span className="font-semibold w-40">Valid Until:</span>
                      <span>{verificationResult.validUntil}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Information Section */}
            <div className="mt-12 bg-blue-50 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                How to Verify Your Certificate
              </h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">1</span>
                  <span>Locate the unique Certificate ID on your certificate document</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">2</span>
                  <span>Enter the Certificate ID in the form above</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">3</span>
                  <span>Click "Verify Certificate" to validate the authenticity</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center mr-3 mt-1 flex-shrink-0">4</span>
                  <span>View the certificate details if verification is successful</span>
                </li>
              </ol>
            </div>

            {/* Contact Support */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">
                Having trouble verifying your certificate? Need assistance?
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300"
              >
                Contact Support
              </a>
            </div>
          </div>
        </section>

        {/* Why Verify Section */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
              Why Verify Certificates?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Authenticity</h3>
                <p className="text-gray-600 text-center">
                  Confirm that your certificate is genuine and issued by Help Me Buddy IT
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Security</h3>
                <p className="text-gray-600 text-center">
                  Protect against fraudulent certificates and ensure credential integrity
                </p>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">Instant</h3>
                <p className="text-gray-600 text-center">
                  Get immediate verification results with our fast and reliable system
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
