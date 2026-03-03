'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [stats, setStats] = useState({
    certificates: 0,
    blogPosts: 0,
    categories: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('adminToken');
    const username = localStorage.getItem('adminUsername');
    
    if (!token) {
      router.push('/admin/login');
    } else {
      setIsAuthenticated(true);
      setAdminUsername(username || 'Admin');
      fetchStats();
    }
  }, [router]);

  const fetchStats = async () => {
    try {
      const [certRes, blogRes, catRes] = await Promise.all([
        fetch('/api/certificates'),
        fetch('/api/blog-posts'),
        fetch('/api/categories')
      ]);

      let certificates = 0, blogPosts = 0, categories = 0;

      if (certRes.ok) {
        const certData = await certRes.json();
        certificates = Array.isArray(certData) ? certData.length : 0;
      }

      if (blogRes.ok) {
        const blogData = await blogRes.json();
        blogPosts = Array.isArray(blogData) ? blogData.length : 0;
      }

      if (catRes.ok) {
        const catData = await catRes.json();
        categories = Array.isArray(catData) ? catData.length : 0;
      }

      setStats({ certificates, blogPosts, categories });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    router.push('/admin/login');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mb-4"></div>
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  const adminModules = [
    {
      title: 'Certificate Management',
      description: 'Manage certificates issued to users',
      icon: '📜',
      href: '/admin/certificates',
      color: 'from-blue-500 to-blue-600',
      stats: `${stats.certificates} certificates`,
      actions: [
        { label: 'View All', href: '/admin/certificates' },
        { label: 'Create New', href: '/admin/certificates/create' }
      ]
    },
    {
      title: 'Blog Posts',
      description: 'Create and manage blog content',
      icon: '📝',
      href: '/admin/blog',
      color: 'from-purple-500 to-purple-600',
      stats: `${stats.blogPosts} posts`,
      actions: [
        { label: 'View All', href: '/admin/blog' },
        { label: 'Create New', href: '/admin/blog/create' }
      ]
    },
    {
      title: 'Categories',
      description: 'Manage blog post categories',
      icon: '📂',
      href: '/admin/categories',
      color: 'from-green-500 to-green-600',
      stats: `${stats.categories} categories`,
      actions: [
        { label: 'View All', href: '/admin/categories' },
        { label: 'Create New', href: '/admin/categories/create' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-blue-100">Welcome back, <span className="font-semibold">{adminUsername}</span></p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-white/20 hover:bg-white/30 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center backdrop-blur"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Certificates</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{stats.certificates}</p>
              </div>
              <div className="text-4xl">📜</div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600 text-sm font-medium">Blog Posts</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{stats.blogPosts}</p>
              </div>
              <div className="text-4xl">📝</div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-600 text-sm font-medium">Categories</p>
                <p className="text-4xl font-bold text-gray-900 mt-2">{stats.categories}</p>
              </div>
              <div className="text-4xl">📂</div>
            </div>
          </div>
        </div>

        {/* Admin Modules Grid */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Admin Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminModules.map((module, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${module.color} p-6 text-white`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-2xl font-bold">{module.title}</h3>
                      <p className="text-blue-100 text-sm mt-1">{module.description}</p>
                    </div>
                    <span className="text-4xl">{module.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-600">Current Status</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{module.stats}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {module.actions.map((action, idx) => (
                      <Link
                        key={idx}
                        href={action.href}
                        className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all duration-300 text-center ${
                          idx === 0
                            ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                            : `bg-gradient-to-r ${module.color} text-white hover:shadow-lg`
                        }`}
                      >
                        {action.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Footer link */}
                <Link
                  href={module.href}
                  className="block px-6 py-3 bg-gray-50 hover:bg-gray-100 border-t border-gray-200 text-center text-gray-700 font-medium text-sm transition-colors"
                >
                  View Dashboard →
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Access Menu */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Access Menu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { label: 'Certificates', href: '/admin/certificates', icon: '📜' },
              { label: 'New Certificate', href: '/admin/certificates/create', icon: '➕' },
              { label: 'Blog Posts', href: '/admin/blog', icon: '📝' },
              { label: 'New Post', href: '/admin/blog/create', icon: '✍️' },
              { label: 'Categories', href: '/admin/categories', icon: '📂' },
              { label: 'New Category', href: '/admin/categories/create', icon: '📁' }
            ].map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-lg hover:border-primary hover:shadow-lg transition-all duration-300 group"
              >
                <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</span>
                <span className="text-sm font-medium text-gray-700 text-center group-hover:text-primary transition-colors">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-2">📜 Certificate Management</h3>
            <p className="text-sm text-blue-800">Create, view, and manage user certificates. Verify certificates through the public verification page.</p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-purple-900 mb-2">📝 Blog Management</h3>
            <p className="text-sm text-purple-800">Write and publish blog posts with AI-powered content generation. Organize posts by category.</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="text-lg font-bold text-green-900 mb-2">📂 Category Management</h3>
            <p className="text-sm text-green-800">Create and manage blog categories to organize your content effectively.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
