import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Smartphone, Brain, Database, Code, Zap, Filter, Clock, CheckCircle } from 'lucide-react';

const Services = () => {
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');

  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Modern, responsive websites built with cutting-edge technologies',
      domain: 'web',
      duration: 'medium',
      price: '₹1,500 - ₹5,000',
      timeframe: '1-3 weeks',
      features: [
        'React.js/Next.js development',
        'Node.js backend with Express',
        'MongoDB/PostgreSQL database',
        'Responsive design',
        'API integration',
        'Deployment & hosting setup'
      ],
      popular: true
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications',
      domain: 'mobile',
      duration: 'long',
      price: '₹2,500 - ₹8,000',
      timeframe: '2-4 weeks',
      features: [
        'React Native development',
        'Flutter applications',
        'iOS/Android compatibility',
        'Push notifications',
        'API integration',
        'App store deployment'
      ],
      popular: false
    },
    {
      icon: Brain,
      title: 'Machine Learning Projects',
      description: 'AI-powered solutions and intelligent systems',
      domain: 'ai',
      duration: 'long',
      price: '₹3,000 - ₹10,000',
      timeframe: '2-5 weeks',
      features: [
        'Python/TensorFlow implementation',
        'Data preprocessing & analysis',
        'Model training & evaluation',
        'Computer vision projects',
        'NLP applications',
        'Deployment with Flask/FastAPI'
      ],
      popular: false
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Robust server-side architecture and databases',
      domain: 'web',
      duration: 'medium',
      price: '₹1,200 - ₹4,000',
      timeframe: '1-2 weeks',
      features: [
        'RESTful API development',
        'Database design & optimization',
        'Authentication & authorization',
        'Cloud service integration',
        'Performance optimization',
        'Security implementation'
      ],
      popular: false
    },
    {
      icon: Code,
      title: 'Final Year Projects',
      description: 'Complete end-to-end project development',
      domain: 'all',
      duration: 'long',
      price: '₹5,000 - ₹15,000',
      timeframe: '3-6 weeks',
      features: [
        'Full-stack development',
        'Complete documentation',
        'Code explanation sessions',
        'Presentation support',
        'Deployment assistance',
        'Post-delivery support'
      ],
      popular: true
    },
    {
      icon: Zap,
      title: 'Mini Projects',
      description: 'Quick prototypes and small-scale applications',
      domain: 'all',
      duration: 'short',
      price: '₹500 - ₹2,000',
      timeframe: '3-7 days',
      features: [
        'Rapid prototyping',
        'Basic functionality',
        'Simple UI/UX',
        'Source code delivery',
        'Basic documentation',
        'Quick turnaround'
      ],
      popular: false
    }
  ];

  const filteredServices = services.filter(service => {
    const domainMatch = selectedDomain === 'all' || service.domain === selectedDomain || service.domain === 'all';
    const durationMatch = selectedDuration === 'all' || service.duration === selectedDuration;
    return domainMatch && durationMatch;
  });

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
                Our Services
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive project development solutions tailored for software students
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 items-center justify-center">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <span className="text-gray-400">Filter by:</span>
            </div>
            
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Domains</option>
              <option value="web">Web Development</option>
              <option value="mobile">Mobile Apps</option>
              <option value="ai">AI/ML</option>
            </select>
            
            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="bg-gray-800 text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Durations</option>
              <option value="short">Short Term (1 week)</option>
              <option value="medium">Medium Term (1-3 weeks)</option>
              <option value="long">Long Term (3+ weeks)</option>
            </select>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-gray-800 rounded-xl p-6 border transition-all duration-300 hover:transform hover:scale-105 relative ${
                  service.popular 
                    ? 'border-blue-500 shadow-lg shadow-blue-500/20' 
                    : 'border-gray-700 hover:border-blue-500'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Popular
                    </span>
                  </div>
                )}
                
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg mb-4">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400 mb-4">{service.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-gray-300">{service.timeframe}</span>
                  </div>
                  <div className="text-lg font-bold text-blue-400">{service.price}</div>
                </div>
                
                <div className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link to="/contact" className="w-full">
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-200">
                  Get Quote
                </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Our Process
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Simple, transparent process from idea to delivery
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Requirement Analysis', description: 'We analyze your project requirements and provide detailed consultation.' },
              { step: '02', title: 'Planning & Design', description: 'Create detailed project plan, architecture, and design specifications.' },
              { step: '03', title: 'Development', description: 'Build your project using latest technologies and best practices.' },
              { step: '04', title: 'Delivery & Support', description: 'Deliver complete project with documentation and ongoing support.' }
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{process.step}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{process.title}</h3>
                <p className="text-gray-400">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;