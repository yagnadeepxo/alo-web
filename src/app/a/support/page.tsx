'use client'
export default function Support() {
    return (
      <main className="font-mono min-h-screen bg-white text-black px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-6xl font-bold mb-4 tracking-tight bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent">
              Support
            </h1>
            <div className="w-16 h-1 bg-black mx-auto rounded-full"></div>
          </div>
  
          {/* Main Content */}
          <div className="text-center">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-black p-12 rounded-2xl shadow-lg mb-12">
              <div className="mb-8">
                <div className="w-20 h-20 border-2 border-black rounded-full flex items-center justify-center mx-auto mb-6 bg-white">
                  <span className="text-3xl">💬</span>
                </div>
                <h2 className="text-2xl font-bold mb-6">We're Here to Help</h2>
                <p className="text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
                  If you have any questions, feedback, or need help with the extension, please reach out to us. We'll get back to you as soon as possible.
                </p>
              </div>
  
              {/* Contact CTA */}
              <div className="bg-black text-white border-2 border-black p-8 rounded-xl">
                <p className="text-xl mb-6 font-semibold">
                  Get in Touch
                </p>
                <a 
                  href="mailto:yagnadeep.xo@gmail.com" 
                  className="inline-block text-2xl font-bold underline hover:bg-white hover:text-black transition-all duration-300 px-6 py-3 rounded-lg"
                >
                  yagnadeep.xo@gmail.com
                </a>
              </div>
            </div>
          </div>
  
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