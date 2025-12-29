import { FaSeedling, FaHeartbeat, FaHandHoldingWater, FaSnowflake, FaFire, FaClipboardCheck } from 'react-icons/fa'
import { IconType } from 'react-icons'

interface Process {
  Icon: IconType
  title: string
  description: string
  details: string[]
}

export default function FarmProcess() {
  const processes: Process[] = [
    {
      Icon: FaSeedling,
      title: 'Goat Breeds',
      description: 'We raise Saanen, Alpine, and Nubian breeds, as well as cross-breeds, selected for their excellent milk production and adaptability to hot climates.',
      details: [
        'Saanen: High milk yield, gentle temperament',
        'Alpine: Hardy and adaptable',
        'Nubian: Rich, creamy milk',
        'Cross-breeds: Optimized for local conditions',
      ],
    },
    {
      Icon: FaHeartbeat,
      title: 'Feeding & Nutrition',
      description: 'Our goats receive a balanced diet of quality feed, fresh forage, and clean water to ensure optimal health and milk quality.',
      details: [
        'High-quality commercial feed',
        'Fresh green forage daily',
        'Mineral supplements',
        'Clean, fresh water available 24/7',
      ],
    },
    {
      Icon: FaHeartbeat,
      title: 'Animal Health & Vaccination',
      description: 'Regular health checks, vaccinations, and preventive care ensure our goats remain healthy and productive.',
      details: [
        'Regular veterinary check-ups',
        'Scheduled vaccination programs',
        'Disease prevention protocols',
        'Health records maintained for each animal',
      ],
    },
    {
      Icon: FaHandHoldingWater,
      title: 'Milking SOP',
      description: 'Clean, hygienic milking procedures following strict Standard Operating Procedures.',
      details: [
        'Udder cleaning and sanitization before milking',
        'Clean milking equipment and environment',
        'Trained milking staff',
        'Immediate transfer to processing',
      ],
    },
    {
      Icon: FaSnowflake,
      title: 'Rapid Chilling',
      description: 'Milk is rapidly chilled to below 4°C immediately after milking to preserve freshness and prevent bacterial growth.',
      details: [
        'Chilled within 30 minutes of milking',
        'Temperature maintained below 4°C',
        'Cold storage facilities',
        'Temperature monitoring systems',
      ],
    },
    {
      Icon: FaFire,
      title: 'Pasteurization Process',
      description: 'All milk undergoes proper pasteurization to eliminate harmful bacteria while preserving nutritional value.',
      details: [
        'HTST (High-Temperature Short-Time) pasteurization',
        'Temperature: 72°C for 15 seconds',
        'Rapid cooling after pasteurization',
        'Quality testing before packaging',
      ],
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-farm-cream to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-farm-green text-center mb-4">
            Our Farm & Process
          </h1>
          <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto">
            From goat breeds to pasteurization, discover how we ensure quality and safety
            at every step of production.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {processes.map((process, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="bg-farm-green text-white w-20 h-20 rounded-full flex items-center justify-center mb-6">
                    <process.Icon className="text-4xl" />
                  </div>
                  <h2 className="text-3xl font-bold text-farm-green mb-4">{process.title}</h2>
                  <p className="text-lg text-gray-700 mb-4">{process.description}</p>
                  <ul className="space-y-2">
                    {process.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-farm-green mr-2">✓</span>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
                  <div className="bg-farm-cream h-64 rounded-lg flex items-center justify-center">
                    <span className="text-6xl">
                      {index === 0 && '🐐'}
                      {index === 1 && '🌾'}
                      {index === 2 && '💉'}
                      {index === 3 && '🥛'}
                      {index === 4 && '❄️'}
                      {index === 5 && '🔥'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-16 bg-farm-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-lg">
            <div className="flex items-center justify-center mb-6">
              <FaClipboardCheck className="text-5xl text-farm-green" />
            </div>
            <h2 className="text-3xl font-bold text-farm-green text-center mb-6">
              Quality Assurance at Every Step
            </h2>
            <p className="text-lg text-gray-700 text-center max-w-3xl mx-auto">
              Our comprehensive quality control measures ensure that every batch of milk
              meets our high standards. From farm to table, we maintain strict protocols
              and continuous monitoring to deliver safe, pure, and high-quality products.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

