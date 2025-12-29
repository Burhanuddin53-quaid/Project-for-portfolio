import Image from 'next/image'
import { FaHeart, FaShieldAlt, FaLeaf } from 'react-icons/fa'

export default function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-farm-cream to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-farm-green text-center mb-4">
            About Pure Goat Dairy
          </h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Committed to providing safe, hygienic, and consistent goat milk supply
            from our farm to your table.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-farm-cream p-8 rounded-lg">
              <h2 className="text-3xl font-bold text-farm-green mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700">
                To provide safe, hygienic, and consistent goat milk supply through
                quality-focused farming practices, ensuring every product meets the
                highest standards of food safety and quality.
              </p>
            </div>
            <div className="bg-farm-cream p-8 rounded-lg">
              <h2 className="text-3xl font-bold text-farm-green mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700">
                To become a trusted supplier for milk shops and supermarkets across
                the region, recognized for our commitment to quality, safety, and
                sustainable farming practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Goat Milk */}
      <section className="py-16 bg-farm-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-farm-green text-center mb-12">
            Why Goat Milk?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Nutritional Benefits</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Easier to digest than cow's milk</li>
                <li>• Rich in essential vitamins and minerals</li>
                <li>• Lower lactose content</li>
                <li>• High in protein and healthy fats</li>
                <li>• Contains beneficial probiotics</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Health Benefits</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Supports bone health</li>
                <li>• Boosts immune system</li>
                <li>• Promotes healthy skin</li>
                <li>• May help with inflammation</li>
                <li>• Suitable for many dietary needs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-farm-green text-center mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-farm-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHeart className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-farm-green mb-3">Animal Welfare</h3>
              <p className="text-gray-700">
                We prioritize the health and well-being of our goats, ensuring they
                receive proper nutrition, healthcare, and comfortable living conditions.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-farm-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-farm-green mb-3">Food Safety</h3>
              <p className="text-gray-700">
                Strict hygiene protocols, pasteurization, and quality checks ensure
                every product is safe for consumption.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-farm-green text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-farm-green mb-3">Sustainable Farming</h3>
              <p className="text-gray-700">
                We practice small-batch, scalable farming that respects the environment
                and ensures long-term sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-farm-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-farm-green text-center mb-12">
            Our Farming Approach
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Small-Batch, Scalable</h3>
              <p className="text-gray-700">
                We maintain quality through small-batch production while having the
                capacity to scale up to meet growing demand. This approach allows us
                to maintain strict quality control at every step.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Quality First</h3>
              <p className="text-gray-700">
                Every aspect of our operation—from feeding and milking to processing
                and packaging—is designed with quality and safety as the top priorities.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Continuous Improvement</h3>
              <p className="text-gray-700">
                We regularly review and improve our processes, staying updated with
                the latest food safety standards and best practices in dairy farming.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

