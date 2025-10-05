import React from "react";

// Ei component-ti "Terms and Conditions" page toiri korbe
const TermsPage = () => {
  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-6 max-w-4xl">
        <header className="text-center mb-12">
          <p className="text-sm text-gray-500 uppercase tracking-widest">CURRENT AS OF OCTOBER 2025</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">Terms & Conditions</h1>
        </header>
        <div className="prose lg:prose-xl max-w-none text-gray-700">
          <p>
            Welcome to <strong>PROPERTY RENTALS</strong>. Please read these terms and conditions carefully before using our services. By accessing or using our Website, you agree to be bound by these Terms.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>
            By using the Website, you acknowledge that you have read, understood, and agree to be bound by these Terms. We reserve the right to update these Terms at any time.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">2. Use of the Website</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>You must be at least 18 years old to use the Website.</li>
            <li>You agree to use the Website for lawful purposes only.</li>
            <li>You are responsible for maintaining the security of your account.</li>
          </ol>

          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">3. Privacy Policy</h2>
          <p>
            Your use of the Website is also governed by our Privacy Policy, which is incorporated by reference into these Terms.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">4. Intellectual Property</h2>
          <p>
            All content on the Website, including text, graphics, and logos, is the property of PROPERTY RENTALS and is protected by copyright laws.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">5. Limitation of Liability</h2>
          <p>
            PROPERTY RENTALS shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the Website.
          </p>

          <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">6. Governing Law</h2>
          <p>
            These Terms shall be governed by the laws of Bangladesh. If you have any questions, please contact us at <span className="text-indigo-600">support@property-rental.com</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
