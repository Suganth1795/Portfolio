import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Quote, User, GraduationCap, Calendar } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Aisha',
      college: 'IIT Banglore',
      course: 'Computer Science',
      rating: 5,
      project: 'E-commerce Platform',
      duration: '3 weeks',
      testimonial: 'Outstanding work! The team delivered exactly what I needed for my final year project. The code quality was excellent and they provided detailed documentation. Highly recommended!',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Suganth',
      college: 'BIT Sathy',
      course: 'Computer Science And Business Systems',
      rating: 5,
      project: 'Mobile App Development',
      duration: '2 weeks',
      testimonial: 'Amazing experience! They built a perfect mobile app for my project and guided me through every step. The app was published successfully and got great reviews from professors.',
      image: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      name: 'Sheik',
      college: 'VIT Vellore',
      course: 'Data Science',
      rating: 5,
      project: 'ML Classification System',
      duration: '4 weeks',
      testimonial: 'Incredible work on my machine learning project! They implemented complex algorithms and achieved 95% accuracy. The presentation support was also excellent.',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'Manmathan',
      college: 'BIT Banglore',
      course: 'Software Engineering',
      rating: 5,
      project: 'Full Stack Web App',
      duration: '3 weeks',
      testimonial: 'Professional service with quick turnaround. They understood my requirements perfectly and delivered a scalable web application. Great communication throughout!',
      image: 'https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      name: 'Hari Haran',
      college: 'SRM Institute',
      course: 'Computer Applications',
      rating: 5,
      project: 'Inventory Management',
      duration: '2 weeks',
      testimonial: 'Perfect solution for my mini project! The system was user-friendly and well-documented. They even provided training on how to demo it effectively.',
      image: 'https://images.pexels.com/photos/3756616/pexels-photo-3756616.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 6,
      name: 'Aishwarya',
      college: 'Anna University',
      course: 'Electronics & Communication',
      rating: 5,
      project: 'IoT Smart Home System',
      duration: '5 weeks',
      testimonial: 'Excellent work on my IoT project! They integrated hardware and software seamlessly. The project won the best project award in our college tech fest!',
      image: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const stats = [
    { label: 'Happy Students', value: '1000+', icon: User },
    { label: 'Projects Completed', value: '500+', icon: GraduationCap },
    { label: 'Average Rating', value: '4.9/5', icon: Star },
    { label: 'Years Experience', value: '3+', icon: Calendar }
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
                Student Success Stories
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Hear from our amazing students who achieved their academic goals with our help
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-blue-400 mb-1">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 relative"
              >
                <div className="absolute -top-3 -left-3">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-2">
                    <Quote className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{testimonial.name}</h3>
                    <p className="text-sm text-gray-400">{testimonial.college}</p>
                    <p className="text-xs text-gray-500">{testimonial.course}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-300 mb-4 italic">"{testimonial.testimonial}"</p>
                
                <div className="border-t border-gray-700 pt-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-blue-400 font-medium">{testimonial.project}</p>
                      <p className="text-xs text-gray-500">Project Duration: {testimonial.duration}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="h-3 w-3 mr-1" />
                        {testimonial.duration}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Section */}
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
                Success Metrics
              </span>
            </h2>
            <p className="text-xl text-gray-300">
              Real results from real students
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Project Success Rate',
                value: '99.5%',
                description: 'Projects delivered successfully',
                color: 'from-green-500 to-green-600'
              },
              {
                title: 'Student Satisfaction',
                value: '4.9/5',
                description: 'Average rating from students',
                color: 'from-blue-500 to-blue-600'
              },
              {
                title: 'On-Time Delivery',
                value: '98%',
                description: 'Projects delivered on schedule',
                color: 'from-purple-500 to-purple-600'
              }
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-800 rounded-xl p-8 text-center border border-gray-700 hover:border-blue-500 transition-colors duration-300"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${metric.color} rounded-full mb-4`}>
                  <Star className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-blue-400 mb-2">{metric.value}</div>
                <h3 className="text-xl font-semibold mb-2">{metric.title}</h3>
                <p className="text-gray-400">{metric.description}</p>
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
              Ready to Be Our Next Success Story?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Join thousands of students who have achieved their academic goals with our expert guidance.
            </p>
            <Link to="/contact" className='flex items-center justify-center'>
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-200">
              Start Your Project Today
            </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;