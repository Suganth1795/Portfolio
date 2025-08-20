import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle, MessageCircle, Phone, Mail } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqCategories = [
    {
      title: 'General Questions',
      questions: [
        {
          question: 'What types of projects do you work on?',
          answer: 'We work on a wide range of projects including web development, mobile apps, machine learning, AI projects, final year projects, mini projects, and more. Our expertise covers React, Node.js, Python, Flutter, and many other technologies.'
        },
        {
          question: 'How do you ensure project quality?',
          answer: 'We maintain high quality standards through code reviews, testing, comprehensive documentation, and following industry best practices. Each project undergoes multiple quality checks before delivery.'
        },
        {
          question: 'Can you help with project documentation?',
          answer: 'Absolutely! We provide complete project documentation including project reports, technical documentation, user manuals, and presentation materials. Documentation is included in all our plans.'
        },
        {
          question: 'Do you provide code explanation?',
          answer: 'Yes, we provide detailed code explanations and walkthroughs for all our projects. We help students understand the implementation and can conduct online sessions to explain the code structure and logic.'
        }
      ]
    },
    {
      title: 'Pricing & Payments',
      questions: [
        {
          question: 'How much do projects cost?',
          answer: 'Our pricing starts from ₹500 for mini projects and goes up to ₹15,000+ for complex final year projects. The cost depends on project complexity, technology stack, and timeline requirements.'
        },
        {
          question: 'Can I pay in installments?',
          answer: 'Yes, we offer flexible payment options. For projects above ₹2000, you can pay 50% as advance and the remaining 50% upon delivery. We accept UPI, bank transfers, and online payments.'
        },
        {
          question: 'What if I need changes after delivery?',
          answer: 'Each plan includes a specific number of revisions. Minor changes are usually accommodated free of cost within the revision limit. Major changes may incur additional charges based on the scope.'
        },
        {
          question: 'Do you offer refunds?',
          answer: 'We have a satisfaction guarantee policy. If we cannot deliver your project as per requirements, we offer a full refund. However, refunds are not available once the project is delivered and accepted.'
        }
      ]
    },
    {
      title: 'Timeline & Delivery',
      questions: [
        {
          question: 'How long does it take to complete a project?',
          answer: 'Timeline depends on project complexity: Mini projects (3-7 days), Medium projects (1-3 weeks), Complex projects (3-6 weeks). We provide accurate timelines after requirement analysis.'
        },
        {
          question: 'Can you deliver projects urgently?',
          answer: 'Yes, we offer express delivery options for urgent requirements. Express delivery typically costs 50% extra and can reduce delivery time by 50%. Subject to availability and project complexity.'
        },
        {
          question: 'What if you miss the deadline?',
          answer: 'We take deadlines seriously and have a 98% on-time delivery rate. In rare cases of delays, we provide compensation or work extra hours to meet your academic deadlines.'
        },
        {
          question: 'How do you handle project updates?',
          answer: 'We provide regular updates throughout the development process. You can track progress and provide feedback at each milestone. We use project management tools for transparent communication.'
        }
      ]
    },
    {
      title: 'Technical Support',
      questions: [
        {
          question: 'Do you provide post-delivery support?',
          answer: 'Yes, we provide 30 days of free support after delivery for bug fixes and minor issues. Extended support packages are available for ongoing maintenance and updates.'
        },
        {
          question: 'What if I face issues during project demo?',
          answer: 'We provide demo support and can assist you during presentations. We also provide detailed demo scripts and can conduct practice sessions to ensure successful project demonstrations.'
        },
        {
          question: 'Can you help with deployment and hosting?',
          answer: 'Yes, we provide deployment assistance and can help set up hosting for your projects. We work with various platforms like Heroku, Netlify, AWS, and Firebase for deployment.'
        },
        {
          question: 'Do you provide source code?',
          answer: 'Yes, you get complete source code with proper commenting and documentation. The code is yours to keep and modify as needed. We also provide guidance on code structure and modifications.'
        }
      ]
    }
  ];

  const toggleFAQ = (categoryIndex: number, questionIndex: number) => {
    const index = categoryIndex * 100 + questionIndex;
    setOpenIndex(openIndex === index ? null : index);
  };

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
            <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-6">
              <HelpCircle className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Got Questions?
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Find answers to common questions about our services, pricing, and project delivery process
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="mb-12"
            >
              <h2 className="text-2xl font-bold mb-6 text-center">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {category.title}
                </span>
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, questionIndex) => {
                  const index = categoryIndex * 100 + questionIndex;
                  const isOpen = openIndex === index;
                  
                  return (
                    <div
                      key={questionIndex}
                      className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-700 transition-colors duration-200"
                      >
                        <span className="text-lg font-medium text-white pr-4">
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-blue-400 flex-shrink-0" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-blue-400 flex-shrink-0" />
                        )}
                      </button>
                      
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-6 pb-4 border-t border-gray-700">
                              <p className="text-gray-300 pt-4">{faq.answer}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: MessageCircle, title: '2 Hour Response', description: 'Average response time to queries' },
              { icon: Phone, title: '24/7 Support', description: 'Available for urgent project needs' },
              { icon: HelpCircle, title: '1000+ Questions', description: 'Answered and resolved' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{stat.title}</h3>
                <p className="text-gray-400">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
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
              Can't find the answer you're looking for? Our team is here to help you with personalized assistance.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:9342416670"
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-200 flex items-center justify-center"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call Us: 9342416670
              </a>
              
              <a
                href="mailto:suganthcl@gmail.com"
                className="border border-blue-500 text-blue-400 px-8 py-3 rounded-full font-semibold hover:bg-blue-500 hover:text-white transition-all duration-200 flex items-center justify-center"
              >
                <Mail className="h-5 w-5 mr-2" />
                Email Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;