import { FaCheckCircle } from 'react-icons/fa'

const products = [
  {
    name: 'Fresh Pasteurized Goat Milk',
    icon: '🥛',
    description: 'Pure, pasteurized goat milk with all its natural goodness preserved.',
    benefits: [
      'Rich in protein and essential vitamins',
      'Easier to digest than cow\'s milk',
      'Lower lactose content',
      'High in calcium and phosphorus',
    ],
    packaging: ['500ml', '1 Liter', '2 Liters'],
    storage: 'Store refrigerated at 2-4°C. Consume within 5-7 days of opening.',
  },
  {
    name: 'Goat Cheese',
    icon: '🧀',
    description: 'Creamy, tangy goat cheese made from fresh pasteurized milk.',
    benefits: [
      'Rich in protein and probiotics',
      'Lower in calories than cow\'s milk cheese',
      'Contains healthy fats',
      'Great source of calcium',
    ],
    packaging: ['200g', '500g', '1kg'],
    storage: 'Store refrigerated at 2-4°C. Consume within 2-3 weeks of opening.',
  },
  {
    name: 'Goat Butter',
    icon: '🧈',
    description: 'Smooth, creamy butter churned from fresh goat milk.',
    benefits: [
      'Rich in healthy fats',
      'Contains vitamins A, D, and E',
      'Creamy texture and mild flavor',
      'Versatile for cooking and baking',
    ],
    packaging: ['250g', '500g', '1kg'],
    storage: 'Store refrigerated at 2-4°C. Can be frozen for longer storage.',
  },
  {
    name: 'Clarified Butter (Ghee)',
    icon: '🫕',
    description: 'Pure, clarified butter with extended shelf life and rich flavor.',
    benefits: [
      'High smoke point for cooking',
      'Rich in healthy fats',
      'Lactose-free',
      'Long shelf life',
      'Traditional and versatile',
    ],
    packaging: ['250g', '500g', '1kg'],
    storage: 'Store at room temperature in a cool, dry place. Refrigeration optional.',
  },
]

export default function Products() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-farm-cream to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-farm-green text-center mb-4">
            Our Products
          </h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Premium goat milk products, carefully processed and packaged to maintain
            freshness, quality, and nutritional value.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-farm-cream rounded-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="text-6xl">{product.icon}</div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-farm-green mb-2">
                      {product.name}
                    </h2>
                    <p className="text-gray-700">{product.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-farm-green mb-3">Benefits:</h3>
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <FaCheckCircle className="text-farm-green mr-2 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-farm-green mb-3">
                    Available Sizes:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.packaging.map((size, idx) => (
                      <span
                        key={idx}
                        className="bg-white px-4 py-2 rounded-lg text-farm-green font-medium"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg">
                  <h3 className="text-lg font-semibold text-farm-green mb-2">
                    Storage Instructions:
                  </h3>
                  <p className="text-gray-700">{product.storage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-farm-green text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Interested in Our Products?
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Contact us to place an order or learn more about bulk purchasing options.
          </p>
          <a
            href="/contact"
            className="bg-white text-farm-green px-8 py-3 rounded-lg font-semibold hover:bg-farm-cream transition-colors inline-block"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}

