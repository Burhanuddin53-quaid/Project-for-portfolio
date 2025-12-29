import Link from 'next/link'
import { FaStore, FaShoppingCart, FaBox, FaHandshake, FaCheckCircle } from 'react-icons/fa'
import { IconType } from 'react-icons'

interface BusinessType {
  Icon: IconType
  title: string
  description: string
  benefits: string[]
}

export default function Business() {
  const businessTypes: BusinessType[] = [
    {
      Icon: FaStore,
      title: 'Milk Shops',
      description: 'Reliable supply of fresh pasteurized goat milk for your daily customers.',
      benefits: [
        'Consistent daily supply',
        'Fresh products delivered regularly',
        'Competitive pricing',
        'Quality assurance',
      ],
    },
    {
      Icon: FaShoppingCart,
      title: 'Supermarkets',
      description: 'Bulk supply of our complete product range for retail shelves.',
      benefits: [
        'Full product range available',
        'Custom packaging options',
        'Bulk pricing discounts',
        'Regular supply schedules',
      ],
    },
    {
      Icon: FaBox,
      title: 'Bulk Buyers',
      description: 'Custom solutions for restaurants, cafes, and food manufacturers.',
      benefits: [
        'Customized packaging',
        'Flexible order quantities',
        'Dedicated account management',
        'Trial orders available',
      ],
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-farm-cream to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-farm-green text-center mb-4">
            For Businesses
          </h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Partner with us for consistent, quality goat milk products. We supply
            milk shops, supermarkets, and bulk buyers with reliable service.
          </p>
        </div>
      </section>

      {/* Business Types */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {businessTypes.map((business, index) => (
              <div
                key={index}
                className="bg-farm-cream p-8 rounded-lg hover:shadow-xl transition-shadow"
              >
                <div className="bg-farm-green text-white w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                  <business.Icon className="text-4xl" />
                </div>
                <h2 className="text-2xl font-bold text-farm-green text-center mb-4">
                  {business.title}
                </h2>
                <p className="text-gray-700 text-center mb-6">{business.description}</p>
                <ul className="space-y-2">
                  {business.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start">
                      <FaCheckCircle className="text-farm-green mr-2 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="py-16 bg-farm-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-farm-green text-center mb-12">
            Why Partner With Pure Goat Dairy?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Consistent Supply</h3>
              <p className="text-gray-700">
                We maintain reliable production schedules to ensure you never run out
                of products. Our scalable operations can meet growing demand.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Quality Assurance</h3>
              <p className="text-gray-700">
                Every batch is tested and meets our strict quality standards. You can
                trust that our products are safe, fresh, and of the highest quality.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Trial Orders Available</h3>
              <p className="text-gray-700">
                New partners can start with trial orders to test our products and
                service before committing to larger volumes.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold text-farm-green mb-3">Custom Packaging</h3>
              <p className="text-gray-700">
                We offer custom packaging options to meet your specific requirements,
                including private labeling for supermarkets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-farm-green text-center mb-12">
            Partnership Process
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  step: '1',
                  title: 'Initial Inquiry',
                  description: 'Contact us with your requirements and business details.',
                },
                {
                  step: '2',
                  title: 'Discussion & Quotation',
                  description: 'We discuss your needs and provide a customized quotation.',
                },
                {
                  step: '3',
                  title: 'Trial Order (Optional)',
                  description: 'Start with a trial order to experience our products and service.',
                },
                {
                  step: '4',
                  title: 'Partnership Agreement',
                  description: 'Finalize terms and establish a supply partnership.',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="bg-farm-green text-white w-12 h-12 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-farm-green mb-2">{item.title}</h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-farm-green text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FaHandshake className="text-6xl mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Request Supply Partnership
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Ready to partner with us? Contact us today to discuss your requirements
            and start a mutually beneficial partnership.
          </p>
          <Link
            href="/contact"
            className="bg-white text-farm-green px-8 py-3 rounded-lg font-semibold hover:bg-farm-cream transition-colors inline-block"
          >
            Contact Us Now
          </Link>
        </div>
      </section>
    </div>
  )
}

