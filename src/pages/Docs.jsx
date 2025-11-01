import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

const Docs = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const sampleRequest = `curl -X POST https://api.yourdomain.com/v1/verify/email \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer YOUR_API_KEY" \\
-d '{
  "email": "test@example.com"
}'`;

  const sampleResponse = `{
  "success": true,
  "message": "OTP sent successfully",
  "request_id": "req_0a9sd8123x"
}`;

  return (
    <div className="flex min-h-screen bg-[#f8fafc] text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white p-6 hidden md:block">
        <h2 className="text-xl font-semibold mb-6">API Reference</h2>
        <nav className="space-y-3">
          <a href="#intro" className="block text-sm hover:text-indigo-600">
            Getting Started
          </a>
          <a href="#auth" className="block text-sm hover:text-indigo-600">
            Authentication
          </a>
          <a href="#email" className="block text-sm hover:text-indigo-600">
            Email Verification API
          </a>
          <a href="#pincode" className="block text-sm hover:text-indigo-600">
            Location & Pincode API
          </a>
          <a href="#form" className="block text-sm hover:text-indigo-600">
            Form Data API
          </a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        <section id="intro" className="mb-10">
          <h1 className="text-3xl font-semibold mb-4">API Documentation</h1>
          <p className="text-gray-600 max-w-2xl">
            Welcome to our developer documentation! You can use our APIs to
            integrate location, email verification (with OTP), and form data
            collection features into your applications with ease.
          </p>
        </section>

        <section id="auth" className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Authentication</h2>
          <p className="text-gray-600 mb-4">
            All requests must include your API key in the Authorization header:
          </p>
          <pre className="bg-gray-900 text-white rounded-lg p-4 text-sm mb-3 overflow-x-auto">
            {`Authorization: Bearer YOUR_API_KEY`}
          </pre>
        </section>

        <section id="email" className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Email Verification API</h2>
          <p className="text-gray-600 mb-6">
            Verify email addresses and send OTPs using our secure API.
          </p>

          <h3 className="text-lg font-semibold mb-2">Endpoint</h3>
          <pre className="bg-gray-900 text-white rounded-lg p-4 text-sm mb-6 overflow-x-auto">
            POST https://api.yourdomain.com/v1/verify/email
          </pre>

          <h3 className="text-lg font-semibold mb-2">Request Example</h3>
          <div className="relative">
            <pre className="bg-gray-900 text-white rounded-lg p-4 text-sm overflow-x-auto mb-2">
              {sampleRequest}
            </pre>
            <button
              onClick={() => handleCopy(sampleRequest)}
              className="absolute top-2 right-2 text-gray-400 hover:text-white transition"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>

          <h3 className="text-lg font-semibold mt-6 mb-2">Response Example</h3>
          <pre className="bg-gray-900 text-green-400 rounded-lg p-4 text-sm overflow-x-auto">
            {sampleResponse}
          </pre>
        </section>

        <section id="pincode" className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Location & Pincode API</h2>
          <p className="text-gray-600 mb-4">
            Get detailed location info by pin code or city across India.
          </p>
          <pre className="bg-gray-900 text-white rounded-lg p-4 text-sm overflow-x-auto">
            GET https://api.yourdomain.com/v1/location?pincode=600001
          </pre>
        </section>

        <section id="form" className="mb-10">
          <h2 className="text-2xl font-semibold mb-4">Form Data API</h2>
          <p className="text-gray-600 mb-4">
            Collect form submissions securely and view them in your dashboard.
          </p>
          <pre className="bg-gray-900 text-white rounded-lg p-4 text-sm overflow-x-auto">
            POST https://api.yourdomain.com/v1/form/submit
          </pre>
        </section>

        <footer className="mt-12 border-t pt-6 text-sm text-gray-500">
          © {new Date().getFullYear()} YourCompany — Built for Developers.
        </footer>
      </main>
    </div>
  );
};

export default Docs;
