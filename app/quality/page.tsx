import { FaShieldAlt, FaSnowflake, FaFire, FaClipboardCheck, FaDatabase, FaCertificate } from 'react-icons/fa'
import { IconType } from 'react-icons'

interface QualityFeature {
  Icon: IconType
  title: string
  description: string
  details: string[]
}

const qualityFeatures: QualityFeature[] = [
  {
    Icon: FaShieldAlt,
    title: 'Hygienic Milking',
    description: 'Strict hygiene protocols ensure clean milking environment and equipment.',
    details: [
      'Udder cleaning and sanitization',
      'Clean milking equipment',
      'Trained milking staff',
      'Sanitary milking parlor',
    ],
  },
  {
    Icon: FaFire,
    title: 'Pasteurization',
    description: 'All milk undergoes proper pasteurization to eliminate harmful bacteria.',
    details: [
      'HTST pasteurization process',
      'Temperature and time monitoring',
      'Rapid cooling after pasteurization',
      'Quality testing before packaging',
    ],
  },
  {
    Icon: FaSnowflake,
    title: 'Cold Chain Management',
    description: 'Maintaining proper temperature throughout the supply chain.',
    details: [
      'Rapid chilling to below 4°C',
      'Refrigerated storage',
      'Temperature-controlled transportation',
      'Continuous temperature monitoring',
    ],
  },
  {
    Icon: FaClipboardCheck,
    title: 'Quality Checks',
    description: 'Regular testing and quality assurance at every stage.',
    details: [
      'Microbiological testing',
      'Chemical composition analysis',
      'Sensory evaluation',
      'Packaging integrity checks',
    ],
  },
  {
    Icon: FaDatabase,
    title: 'Record Keeping',
    description: 'Comprehensive documentation of all processes and batches.',
    details: [
      'Milking records',
      'Processing logs',
      'Quality test results',
      'Distribution records',
    ],
  },
  {
    Icon: FaCertificate,
    title: 'Compliance & Standards',
    description: 'Adherence to food safety standards and regulations.',
    details: [
      'Food safety standards compliance',
      'Regular audits and inspections',
      'Staff training and certification',
      'Continuous improvement programs',
    ],
  },
]

export default function Quality() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-farm-cream to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-farm-green text-center mb-4">
            Quality & Food Safety
          </h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            Our commitment to quality and food safety ensures that every product
            meets the highest standards from farm to table.
          </p>
        </div>
      </section>

      {/* Quality Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {qualityFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-farm-cream p-6 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="bg-farm-green text-white w-16 h-16 rounded-full flex items-center justify-center mb-4">
                  <feature.Icon className="text-4xl" />
                </div>
                <h2 className="text-xl font-bold text-farm-green mb-3">{feature.title}</h2>
                <p className="text-gray-700 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <span className="text-farm-green mr-2">•</span>
                      <span className="text-gray-700">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Batch Tracking */}
      <section className="py-16 bg-farm-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-lg">
            <h2 className="text-3xl font-bold text-farm-green text-center mb-6">
              Batch Tracking & Traceability
            </h2>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg text-gray-700 mb-6 text-center">
                Every batch of our products is tracked from farm to customer, ensuring
                complete traceability and quality assurance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-farm-cream p-4 rounded-lg">
                  <h3 className="font-semibold text-farm-green mb-2">Batch Identification</h3>
                  <p className="text-gray-700 text-sm">
                    Each batch has a unique identification number for tracking.
                  </p>
                </div>
                <div className="bg-farm-cream p-4 rounded-lg">
                  <h3 className="font-semibold text-farm-green mb-2">Production Records</h3>
                  <p className="text-gray-700 text-sm">
                    Detailed records of milking date, processing time, and quality tests.
                  </p>
                </div>
                <div className="bg-farm-cream p-4 rounded-lg">
                  <h3 className="font-semibold text-farm-green mb-2">Distribution Tracking</h3>
                  <p className="text-gray-700 text-sm">
                    Complete records of where and when each batch was distributed.
                  </p>
                </div>
                <div className="bg-farm-cream p-4 rounded-lg">
                  <h3 className="font-semibold text-farm-green mb-2">Quality Documentation</h3>
                  <p className="text-gray-700 text-sm">
                    All quality test results are documented and maintained for each batch.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Food Safety Standards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-farm-green text-center mb-12">
            Food Safety Standards Compliance
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-farm-cream p-8 rounded-lg">
              <p className="text-lg text-gray-700 mb-6">
                We are committed to maintaining the highest food safety standards. Our
                operations comply with:
              </p>
              <ul className="space-y-3">
                {[
                  'Local food safety regulations and standards',
                  'Hygiene and sanitation requirements',
                  'Temperature control standards',
                  'Packaging and labeling requirements',
                  'Staff training and certification programs',
                  'Regular audits and inspections',
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-farm-green mr-3 text-xl">✓</span>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

