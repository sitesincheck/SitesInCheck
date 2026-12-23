import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">SitesInCheck</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
              <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
              <Link href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Never Let a Client Site<br />
          <span className="text-blue-600">Go Down Unnoticed</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Monitor all your client websites from one dashboard. Get instant alerts when sites go down, 
          SSL certificates expire, or forms break. Send beautiful white-label reports to clients.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login" className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 inline-block text-center">
            Start 14-Day Free Trial
          </Link>
          <Link href="/dashboard" className="border border-gray-300 text-gray-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-50 inline-block text-center">
            View Demo
          </Link>
        </div>
        <p className="text-sm text-gray-500 mt-4">No credit card required. Set up in 2 minutes.</p>
      </div>

      {/* Features Section */}
      <div id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need to Protect Your Clients
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Built specifically for agencies and freelancers who manage multiple client websites.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Uptime Monitoring</h3>
              <p className="text-gray-600">
                Check sites every 5 minutes. Get instant alerts via email, Slack, or SMS when a site goes down.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">SSL Certificate Tracking</h3>
              <p className="text-gray-600">
                Never let an SSL certificate expire again. Get warnings 30, 14, and 7 days before expiry.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">White-Label Reports</h3>
              <p className="text-gray-600">
                Send professional, branded reports to clients showing their site is being monitored and protected.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Form Testing</h3>
              <p className="text-gray-600">
                Automatically test contact forms to ensure they're working. Catch broken forms before clients do.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🔔</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Alerts</h3>
              <p className="text-gray-600">
                Get notified immediately when something goes wrong. Choose email, Slack, SMS, or webhooks.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📈</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Client Dashboard</h3>
              <p className="text-gray-600">
                Give clients read-only access to their site status. Reduce "is my site down?" emails by 90%.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Start free, upgrade as you grow. No hidden fees.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Starter</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">$29<span className="text-lg text-gray-500">/month</span></div>
                <p className="text-gray-600 mb-6">Perfect for freelancers</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>Up to 10 client sites</span></li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>5-minute check intervals</span></li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>Email alerts</span></li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>SSL monitoring</span></li>
                </ul>
                <Link href="/login" className="block w-full bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-200 text-center">
                  Start Free Trial
                </Link>
              </div>
            </div>

            <div className="bg-blue-600 rounded-lg shadow-xl overflow-hidden transform scale-105">
              <div className="p-8 text-white">
                <div className="inline-block bg-blue-500 text-xs font-semibold px-3 py-1 rounded-full mb-4">MOST POPULAR</div>
                <h3 className="text-2xl font-bold mb-4">Agency</h3>
                <div className="text-4xl font-bold mb-2">$79<span className="text-lg text-blue-200">/month</span></div>
                <p className="text-blue-100 mb-6">For growing agencies</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center"><span className="text-green-300 mr-2">✓</span><span>Up to 50 client sites</span></li>
                  <li className="flex items-center"><span className="text-green-300 mr-2">✓</span><span>1-minute check intervals</span></li>
                  <li className="flex items-center"><span className="text-green-300 mr-2">✓</span><span>Email, Slack & SMS alerts</span></li>
                  <li className="flex items-center"><span className="text-green-300 mr-2">✓</span><span>White-label reports</span></li>
                </ul>
                <Link href="/login" className="block w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-gray-100 text-center">
                  Start Free Trial
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise</h3>
                <div className="text-4xl font-bold text-gray-900 mb-2">$199<span className="text-lg text-gray-500">/month</span></div>
                <p className="text-gray-600 mb-6">For large agencies</p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>Unlimited sites</span></li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>30-second check intervals</span></li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>API access</span></li>
                  <li className="flex items-center"><span className="text-green-500 mr-2">✓</span><span>Priority support</span></li>
                </ul>
                <Link href="/login" className="block w-full bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-200 text-center">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Start Protecting Your Client Sites Today</h2>
          <Link href="/login" className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100">
            Start Your Free Trial
          </Link>
        </div>
      </div>
    </div>
  );
}
