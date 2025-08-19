'use client'
export default function PrivacyPolicy() {
    return (
      <main className="font-mono min-h-screen bg-white text-black px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="border-b-2 border-black pb-8 mb-12">
            <h1 className="text-4xl font-bold mb-4 tracking-tight">
              Privacy Policy for ALOGRAM
            </h1>
            <p className="text-lg text-gray-700">
              <strong>Effective Date:</strong> August 19, 2025
            </p>
            <p className="text-lg text-gray-700 mt-4">
              At <strong>ALOGRAM</strong>, your privacy is important to us. This Privacy Policy explains what information our Chrome Extension collects, how it is used, and your choices regarding that information.
            </p>
          </div>
  
          {/* Section 1 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-black pl-4">
              1. Information We Collect
            </h2>
            <div className="space-y-6">
              <div className="bg-gray-50 border-2 border-black p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Usage Data</h3>
                <p className="text-gray-700">
                  The extension tracks your interactions with supported AI platforms (e.g., ChatGPT, Claude, Perplexity, etc.), such as the number of prompts you enter and the time you spend.
                </p>
              </div>
              
              <div className="bg-gray-50 border-2 border-black p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Local Storage</h3>
                <p className="text-gray-700">
                  This data is first stored locally in your browser using Chrome's secure storage API.
                </p>
              </div>
              
              <div className="bg-gray-50 border-2 border-black p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Account Data (if you sign in)</h3>
                <p className="text-gray-700">
                  If you create an account with ALOGRAM, your usage data may be synced securely with our servers at <strong>alogram.xyz</strong>.
                </p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-yellow-100 border-2 border-black rounded-lg">
              <p className="font-semibold">
                We <strong>do not</strong> collect your personal chat content or any private messages entered into AI platforms.
              </p>
            </div>
          </section>
  
          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-black pl-4">
              2. How We Use the Data
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border-2 border-black p-4 rounded-lg">
                <p className="text-gray-700">To show you insights about your AI usage.</p>
              </div>
              <div className="bg-white border-2 border-black p-4 rounded-lg">
                <p className="text-gray-700">To help you track productivity and time spent.</p>
              </div>
              <div className="bg-white border-2 border-black p-4 rounded-lg">
                <p className="text-gray-700">To improve the extension and user experience.</p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-red-50 border-2 border-black rounded-lg">
              <p className="font-semibold">
                We do <strong>not</strong> sell, rent, or share your data with advertisers or third parties.
              </p>
            </div>
          </section>
  
          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-black pl-4">
              3. Data Security
            </h2>
            <div className="space-y-4">
              <div className="bg-green-50 border-2 border-black p-6 rounded-lg">
                <p className="text-gray-700 mb-2">
                  <strong>🔒 Encrypted Connections:</strong> All synced data is transmitted using encrypted connections (HTTPS/SSL).
                </p>
                <p className="text-gray-700">
                  <strong>🛡️ Server Protection:</strong> Data stored on our servers is protected with industry-standard security practices.
                </p>
              </div>
            </div>
          </section>
  
          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-black pl-4">
              4. Your Choices
            </h2>
            <div className="space-y-4">
              <div className="bg-blue-50 border-2 border-black p-6 rounded-lg">
                <p className="text-gray-700 mb-3">
                  <strong>✋ Uninstall Anytime:</strong> You may uninstall the extension at any time to stop all data collection.
                </p>
                <p className="text-gray-700">
                  <strong>🗑️ Data Deletion:</strong> If you have an account, you may request deletion of your data by contacting us at{' '}
                  <a href="mailto:yagnadeep.xo@gmail.com" className="font-bold underline hover:bg-yellow-200 transition-colors">
                    yagnadeep.xo@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </section>
  
          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-black pl-4">
              5. Changes to This Policy
            </h2>
            <div className="bg-gray-50 border-2 border-black p-6 rounded-lg">
              <p className="text-gray-700">
                We may update this Privacy Policy from time to time. Updates will be posted at{' '}
                <strong>alogram.xyz/privacy</strong> with a new effective date.
              </p>
            </div>
          </section>
  
          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-black pl-4">
              6. Contact Us
            </h2>
            <div className="bg-black text-white border-2 border-black p-8 rounded-lg text-center">
              <p className="text-lg mb-4">
                If you have any questions or concerns, please contact us:
              </p>
              <a 
                href="mailto:yagnadeep.xo@gmail.com" 
                className="text-xl font-bold underline hover:bg-white hover:text-black transition-colors px-4 py-2 rounded"
              >
                yagnadeep.xo@gmail.com
              </a>
            </div>
          </section>
  
          {/* Back to home */}
          <div className="text-center pt-8 border-t-2 border-black">
            <a 
              href="/" 
              className="inline-block px-6 py-3 border-2 border-black rounded-xl bg-white text-black hover:bg-black hover:text-white transition-all duration-300 font-semibold"
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </main>
    );
  }