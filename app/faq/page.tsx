import { FaChevronDown } from 'react-icons/fa'

const faqs = [
  {
    category: 'Goat Milk Benefits',
    questions: [
      {
        q: 'What are the benefits of goat milk?',
        a: 'Goat milk is easier to digest than cow\'s milk, rich in essential vitamins and minerals, lower in lactose, and contains beneficial probiotics. It supports bone health, boosts the immune system, and promotes healthy skin.',
      },
      {
        q: 'Is goat milk suitable for lactose-intolerant people?',
        a: 'Goat milk has lower lactose content than cow\'s milk, making it easier to digest for many people. However, it still contains lactose, so individuals with severe lactose intolerance should consult with a healthcare provider.',
      },
      {
        q: 'How does goat milk compare to cow\'s milk nutritionally?',
        a: 'Goat milk is rich in protein, calcium, phosphorus, and vitamins A and D. It contains smaller fat globules, making it easier to digest, and has a different protein structure that some people find more tolerable.',
      },
    ],
  },
  {
    category: 'Pasteurization',
    questions: [
      {
        q: 'Why is pasteurization important?',
        a: 'Pasteurization eliminates harmful bacteria and pathogens while preserving the nutritional value of milk. It ensures the milk is safe for consumption and extends its shelf life.',
      },
      {
        q: 'Does pasteurization affect the nutritional value?',
        a: 'Pasteurization preserves most of the nutritional value of milk. The HTST (High-Temperature Short-Time) method we use minimizes nutrient loss while ensuring safety.',
      },
      {
        q: 'What is HTST pasteurization?',
        a: 'HTST (High-Temperature Short-Time) pasteurization heats milk to 72°C for 15 seconds, then rapidly cools it. This method effectively kills harmful bacteria while preserving taste and nutrition.',
      },
    ],
  },
  {
    category: 'Storage & Shelf Life',
    questions: [
      {
        q: 'How should I store goat milk?',
        a: 'Store goat milk refrigerated at 2-4°C. Keep it in its original container and consume within 5-7 days of opening. Always check the expiration date on the package.',
      },
      {
        q: 'What is the shelf life of pasteurized goat milk?',
        a: 'Unopened pasteurized goat milk typically has a shelf life of 7-10 days when stored properly in the refrigerator. Once opened, consume within 5-7 days.',
      },
      {
        q: 'Can I freeze goat milk?',
        a: 'Yes, goat milk can be frozen, though it may slightly change texture. Thaw in the refrigerator and consume within 24 hours. Shake well before using.',
      },
    ],
  },
  {
    category: 'Products & Ordering',
    questions: [
      {
        q: 'What products do you offer?',
        a: 'We offer fresh pasteurized goat milk, goat cheese, goat butter, and clarified butter (ghee). All products are available in various packaging sizes.',
      },
      {
        q: 'How can I place an order?',
        a: 'You can contact us through our contact page, call us, or send a WhatsApp message. We\'ll discuss your requirements and provide pricing and delivery information.',
      },
      {
        q: 'Do you offer bulk discounts?',
        a: 'Yes, we offer competitive pricing for bulk orders. Contact us to discuss your requirements and we\'ll provide a customized quotation.',
      },
    ],
  },
  {
    category: 'Business Partnerships',
    questions: [
      {
        q: 'Do you supply to milk shops and supermarkets?',
        a: 'Yes, we supply to milk shops, supermarkets, and other businesses. We offer consistent supply, custom packaging options, and flexible order quantities.',
      },
      {
        q: 'Can I start with a trial order?',
        a: 'Absolutely! We encourage new partners to start with trial orders to experience our products and service quality before committing to larger volumes.',
      },
      {
        q: 'What are your minimum order quantities?',
        a: 'Minimum order quantities vary depending on the product and location. Contact us with your requirements, and we\'ll provide details on minimum orders and pricing.',
      },
    ],
  },
]

export default function FAQ() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-farm-cream to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-farm-green text-center mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Find answers to common questions about our products, processes, and services.
          </p>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold text-farm-green mb-6">
                  {category.category}
                </h2>
                <div className="space-y-4">
                  {category.questions.map((faq, index) => (
                    <div
                      key={index}
                      className="bg-farm-cream rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <h3 className="text-lg font-semibold text-farm-green mb-3">
                        {faq.q}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-farm-green text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-xl mb-8 text-gray-200">
            Can't find the answer you're looking for? Please get in touch with us.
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

