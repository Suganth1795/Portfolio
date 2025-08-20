'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { AnimatePresence, } from 'framer-motion';




const Toast = ({ show, message, onClose }: { show: boolean; message: string; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.4 }}
          className="fixed top-6 right-6 z-50"
        >
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-lg shadow-xl backdrop-blur-md border border-white/10 ring-1 ring-blue-400/30">
            <CheckCircle className="h-5 w-5 text-green-300" />
            <span className="text-sm font-medium">{message}</span>
            <button
              onClick={onClose}
              className="ml-4 text-white/80 hover:text-white transition text-lg font-bold"
            >
              &times;
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  phone: yup.string().required('Phone number is required'),
  college: yup.string().optional(),
  domain: yup.string().required('Please select a project domain'),
  deadline: yup.string().required('Deadline is required'),
  message: yup.string().required('Message is required')
});

type FormData = yup.InferType<typeof schema>;

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: yupResolver(schema)
  });

  
  const [showToast, setShowToast] = useState(false); // ✅ Toast state

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Failed to submit');

      setShowToast(true); // ✅ Show toast
      reset();

      setTimeout(() => setShowToast(false), 3000); // ✅ Auto-close after 3 seconds
    } catch (err) {
      alert("There was an error submitting your form. Please try again.");
      console.error(err);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      details: '9342416679',
      description: 'Available 24/7 for urgent queries',
      href: 'tel:9342416679'
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: 'suganthcl7@gmail.com',
      description: 'Send us your project requirements',
      href: 'mailto:suganthcl7@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: 'Coimbatore, India',
      description: 'Serving students across India',
      href: null
    },
    {
      icon: Clock,
      title: 'Starting Price',
      details: '₹500',
      description: 'Affordable pricing for students',
      href: null
    }
  ];

  const domains = [
    'Web Development',
    'Mobile App Development',
    'Machine Learning',
    'Artificial Intelligence',
    'Database Management',
    'UI/UX Design',
    'Backend Development',
    'Full Stack Development',
    'Data Science',
    'Cloud Computing',
    'IoT Projects',
    'Other'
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
                Start Your Project
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ready to bring your ideas to life? Get in touch with us and let's discuss your project requirements.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-800 rounded-xl p-6 text-center border border-gray-700 hover:border-blue-500 transition-all duration-300 group"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <info.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{info.title}</h3>
                {info.href ? (
                  <a
                    href={info.href}
                    className="text-blue-400 hover:text-blue-300 font-medium block mb-2"
                  >
                    {info.details}
                  </a>
                ) : (
                  <div className="text-blue-400 font-medium mb-2">{info.details}</div>
                )}
                <p className="text-gray-400 text-sm">{info.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-gray-800 rounded-xl p-8 border border-gray-700"
            >
              <h2 className="text-2xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Send Project Inquiry
                </span>
              </h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register('name')}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    {...register('phone')}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    placeholder="Enter your phone number"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-400">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="college" className="block text-sm font-medium text-gray-300 mb-2">
                    College Name (Optional)
                  </label>
                  <input
                    type="text"
                    id="college"
                    {...register('college')}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    placeholder="Enter your college name"
                  />
                </div>

                <div>
                  <label htmlFor="domain" className="block text-sm font-medium text-gray-300 mb-2">
                    Project Domain *
                  </label>
                  <select
                    id="domain"
                    {...register('domain')}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  >
                    <option value="">Select project domain</option>
                    {domains.map((domain) => (
                      <option key={domain} value={domain}>{domain}</option>
                    ))}
                  </select>
                  {errors.domain && (
                    <p className="mt-1 text-sm text-red-400">{errors.domain.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="deadline" className="block text-sm font-medium text-gray-300 mb-2">
                    Deadline Date *
                  </label>
                  <input
                    type="date"
                    id="deadline"
                    {...register('deadline')}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                  />
                  {errors.deadline && (
                    <p className="mt-1 text-sm text-red-400">{errors.deadline.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Project Description *
                  </label>
                  <textarea
                    id="message"
                    {...register('message')}
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white"
                    placeholder="Describe your project requirements, features needed, and any specific technologies you prefer..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-200 flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Project Inquiry
                </button>
              </form>
            </motion.div>

            {/* Additional Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-semibold mb-4 flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-400 mr-2" />
                  What Happens Next?
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 mt-0.5">1</div>
                    <div>
                      <strong className="text-white">Instant Response</strong>
                      <p className="text-gray-400 text-sm">We'll respond to your inquiry within 2 hours</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 mt-0.5">2</div>
                    <div>
                      <strong className="text-white">Requirement Analysis</strong>
                      <p className="text-gray-400 text-sm">We'll discuss your project in detail</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 mt-0.5">3</div>
                    <div>
                      <strong className="text-white">Quote & Timeline</strong>
                      <p className="text-gray-400 text-sm">Get accurate pricing and delivery timeline</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3 mt-0.5">4</div>
                    <div>
                      <strong className="text-white">Project Kickoff</strong>
                      <p className="text-gray-400 text-sm">Start development with regular updates</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h3 className="text-xl font-semibold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                    <span className="text-gray-300">1000+ successful projects delivered</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                    <span className="text-gray-300">Expert team with industry experience</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                    <span className="text-gray-300">Affordable pricing for students</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                    <span className="text-gray-300">24/7 support and guidance</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                    <span className="text-gray-300">Complete documentation included</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20">
                <h3 className="text-xl font-semibold mb-2">Emergency Support</h3>
                <p className="text-gray-300 mb-4">Need urgent help with your project? We're available 24/7 for critical support.</p>
                <a
                  href="tel:9342416670"
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-200 inline-flex items-center"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now: 9342416670
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
           <Toast
        show={showToast}
        message="✅ Thank you for your inquiry! We'll get back to you within 2 hours."
        onClose={() => setShowToast(false)}
      />
    </div>
  );
};

export default Contact;