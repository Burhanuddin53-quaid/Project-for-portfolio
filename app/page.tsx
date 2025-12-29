import Link from 'next/link'
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa'
import Image from 'next/image'

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-farm-cream to-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-farm-green mb-6">
                Pure & Safe Goat Milk
                <span className="block text-farm-light-green mt-2">
                  From Our Farm to Your Table
                </span>
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                Experience the finest quality goat milk products through our commitment to
                hygienic milking, pasteurized processing, and quality-focused farming practices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="bg-farm-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-farm-light-green transition-colors inline-flex items-center justify-center"
                >
                  Our Products
                  <FaArrowRight className="ml-2" />
                </Link>
                <Link
                  href="/contact"
                  className="bg-white text-farm-green border-2 border-farm-green px-8 py-3 rounded-lg font-semibold hover:bg-farm-cream transition-colors inline-flex items-center justify-center"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80"
                alt="Goat farm"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-farm-cream">
              <div className="text-4xl mb-4">🧼</div>
              <h3 className="text-xl font-bold text-farm-green mb-2">Hygienic Milking</h3>
              <p className="text-gray-700">
                Strict SOPs ensure clean, safe milking practices with proper sanitization
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-farm-cream">
              <div className="text-4xl mb-4">🔥</div>
              <h3 className="text-xl font-bold text-farm-green mb-2">Pasteurized Processing</h3>
              <p className="text-gray-700">
                All milk undergoes proper pasteurization to ensure safety and quality
              </p>
            </div>
            <div className="text-center p-6 rounded-lg bg-farm-cream">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-xl font-bold text-farm-green mb-2">Quality-Focused Farming</h3>
              <p className="text-gray-700">
                Animal welfare, nutrition, and health are our top priorities
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-farm-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-farm-green text-center mb-12">
            Why Choose Pure Goat Dairy?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Rapid chilling to below 4°C after milking',
              'Complete pasteurization process',
              'Cold chain management',
              'Regular quality checks and testing',
              'Batch tracking and traceability',
              'Compliance with food safety standards',
            ].map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <FaCheckCircle className="text-farm-green text-xl mt-1 flex-shrink-0" />
                <p className="text-gray-700 text-lg">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-farm-green text-center mb-12">
            Our Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Fresh Pasteurized Goat Milk', icon: '🥛' },
              { name: 'Goat Cheese', icon: '🧀' },
              { name: 'Goat Butter', icon: '🧈' },
              { name: 'Clarified Butter (Ghee)', icon: '🫕' },
            ].map((product, index) => (
              <div
                key={index}
                className="bg-farm-cream p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{product.icon}</div>
                <h3 className="text-lg font-semibold text-farm-green">{product.name}</h3>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/products"
              className="inline-flex items-center text-farm-green font-semibold hover:text-farm-light-green transition-colors"
            >
              View All Products
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-farm-green text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Pure Goat Milk?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Contact us today to learn more about our products or to start a supply partnership.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-farm-green px-8 py-3 rounded-lg font-semibold hover:bg-farm-cream transition-colors"
            >
              Get in Touch
            </Link>
            <Link
              href="/business"
              className="bg-farm-light-green text-white px-8 py-3 rounded-lg font-semibold hover:bg-farm-brown transition-colors"
            >
              Business Partnership
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

