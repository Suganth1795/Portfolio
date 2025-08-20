import { motion } from 'framer-motion';
import { Check, Star, Zap, Crown, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '₹500',
      period: 'per project',
      description: 'Perfect for mini projects and quick prototypes',
      icon: Zap,
      features: [
        'Mini project development',
        'Basic functionality',
        'Source code delivery',
        'Basic documentation',
        '1 revision included',
        '3-5 days delivery',
        'Email support'
      ],
      popular: false,
      color: 'from-blue-500 to-blue-600'
    },
    {
      name: 'Growth',
      price: '₹1,500',
      period: 'per project',
      description: 'Ideal for full-stack applications and medium projects',
      icon: Star,
      features: [
        'Full-stack development',
        'Database integration',
        'Responsive design',
        'API development',
        '2 revisions included',
        '7-10 days delivery',
        'Priority support',
        'Deployment assistance'
      ],
      popular: true,
      color: 'from-purple-500 to-purple-600'
    },
    {
      name: 'Pro',
      price: '₹2,500+',
      period: 'per project',
      description: 'Complete solution for final year and complex projects',
      icon: Crown,
      features: [
        'Advanced project development',
        'Multiple technology stack',
        'Complete documentation',
        'Code explanation sessions',
        '3 revisions included',
        '2-4 weeks delivery',
        '24/7 support',
        'Presentation support',
        'Post-delivery support'
      ],
      popular: false,
      color: 'from-green-500 to-green-600'
    },
    {
      name: 'Custom',
      price: 'Quote',
      period: 'based on requirements',
      description: 'Tailored solutions for unique and complex requirements',
      icon: Rocket,
      features: [
        'Custom development',
        'Any technology stack',
        'Flexible timeline',
        'Unlimited revisions',
        'Dedicated developer',
        'Custom deliverables',
        'Premium support',
        'Ongoing maintenance',
        'Consultation included'
      ],
      popular: false,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const faqs = [
    {
      question: 'What is included in the basic documentation?',
      answer: 'Basic documentation includes project overview, setup instructions, and key features explanation.'
    },
    {
      question: 'Can I request changes after delivery?',
      answer: 'Yes, each plan includes a specific number of revisions. Additional changes can be made for a small fee.'
    },
    {
      question: 'How do I make payments?',
      answer: 'We accept payments through UPI, bank transfer, or online payment gateways. 50% advance required.'
    },
    {
      question: 'What if I need urgent delivery?',
      answer: 'We offer express delivery options with 24-48 hour turnaround for an additional 50% fee.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Affordable Plans
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Quality work that doesn't break the bank. Choose the perfect plan for your project needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-gray-800 rounded-2xl p-8 border transition-all duration-300 hover:transform hover:scale-105 ${
                  plan.popular 
                    ? 'border-purple-500 shadow-lg shadow-purple-500/20' 
                    : 'border-gray-700 hover:border-blue-500'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${plan.color} rounded-full mb-4`}>
                    <plan.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  <div className="text-4xl font-bold text-blue-400 mb-1">{plan.price}</div>
                  <div className="text-gray-500 text-sm">{plan.period}</div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <Check className="h-4 w-4 text-green-400 mr-3 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}>
                  {plan.name === 'Custom' ? 'Get Quote' : 'Choose Plan'}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Plan Comparison
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              Compare features across all our plans
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-gray-800 rounded-xl overflow-hidden">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-300">Feature</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-300">Starter</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-300">Growth</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-300">Pro</th>
                  <th className="px-6 py-4 text-center text-sm font-medium text-gray-300">Custom</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {[
                  { feature: 'Project Complexity', starter: 'Basic', growth: 'Medium', pro: 'Advanced', custom: 'Any' },
                  { feature: 'Delivery Time', starter: '3-5 days', growth: '7-10 days', pro: '2-4 weeks', custom: 'Flexible' },
                  { feature: 'Revisions', starter: '1', growth: '2', pro: '3', custom: 'Unlimited' },
                  { feature: 'Documentation', starter: 'Basic', growth: 'Standard', pro: 'Complete', custom: 'Custom' },
                  { feature: 'Support', starter: 'Email', growth: 'Priority', pro: '24/7', custom: 'Dedicated' },
                  { feature: 'Code Explanation', starter: '❌', growth: '✅', pro: '✅', custom: '✅' },
                  { feature: 'Deployment', starter: '❌', growth: '✅', pro: '✅', custom: '✅' }
                ].map((row, index) => (
                  <tr key={index} className="hover:bg-gray-700/50">
                    <td className="px-6 py-4 text-sm text-gray-300 font-medium">{row.feature}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 text-center">{row.starter}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 text-center">{row.growth}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 text-center">{row.pro}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 text-center">{row.custom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Frequently Asked Questions
              </span>
            </h2>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-800 rounded-xl p-6 border border-gray-700"
              >
                <h3 className="text-xl font-semibold mb-3 text-blue-400">{faq.question}</h3>
                <p className="text-gray-300">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900/30 to-purple-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold">
              Still Have Questions?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Contact us for a free consultation and custom quote for your project.
            </p>
         <a
         href="https://wa.me/+919342416679?text=Hi%2C%20I'm%20interested%20in%20your%20project%20services.%20Can%20I%20get%20a%20free%20consultation%3F"
         target="_blank"
         rel="noopener noreferrer"
         className="inline-block"
        >
       <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-200">
         Get Free Consultation
        </button>
       </a>

          
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;