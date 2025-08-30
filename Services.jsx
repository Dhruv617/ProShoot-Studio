import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Building, Palette, Camera, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Services = () => {
  const services = [
    {
      icon: ShoppingBag,
      title: 'E-commerce Photography',
      description: 'Clean, professional product shots optimized for online sales with consistent lighting and backgrounds.',
      features: ['White background shots', '360° product views', 'Detail close-ups', 'Size variations'],
      price: 'Starting at $150',
      color: 'from-blue-400 to-cyan-400'
    },
    {
      icon: Heart,
      title: 'Lifestyle Photography',
      description: 'Products in real-world settings that tell your brand story and connect with customers emotionally.',
      features: ['Styled environments', 'Model integration', 'Brand storytelling', 'Social media ready'],
      price: 'Starting at $300',
      color: 'from-purple-400 to-pink-400'
    },
    {
      icon: Building,
      title: 'Commercial Photography',
      description: 'High-end photography for catalogs, advertisements, and marketing campaigns that demand perfection.',
      features: ['Studio lighting', 'Creative concepts', 'Retouching included', 'Print ready files'],
      price: 'Starting at $500',
      color: 'from-orange-400 to-red-400'
    },
    {
      icon: Palette,
      title: 'Creative Concepts',
      description: 'Unique, artistic approaches that make your products stand out from the competition.',
      features: ['Custom styling', 'Artistic direction', 'Mood boards', 'Brand alignment'],
      price: 'Custom Quote',
      color: 'from-green-400 to-teal-400'
    }
  ];

  const handleLearnMore = (serviceName) => {
    toast({
      title: `🚧 ${serviceName} details aren't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
      duration: 4000,
    });
  };

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Camera className="h-6 w-6 text-blue-300" />
            <span className="text-blue-300 font-semibold uppercase tracking-wider">Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-black mb-6">
            <span className="gradient-text">Photography Services</span>
            <br />
            <span className="text-white">That Drive Results</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From e-commerce essentials to creative campaigns, we offer comprehensive photography solutions tailored to your business needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="glass-effect rounded-2xl p-6 h-full hover-lift transition-all duration-300 border border-white/10 hover:border-white/20">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${service.color} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-full h-full text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed">{service.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-400">
                      <Zap className="h-3 w-3 text-blue-300 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="text-lg font-bold gradient-text mb-4">{service.price}</div>

                {/* Button */}
                <Button
                  onClick={() => handleLearnMore(service.title)}
                  className={`w-full bg-gradient-to-r ${service.color} hover:opacity-90 text-white font-semibold rounded-xl transition-all duration-300`}
                >
                  Learn More
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass-effect rounded-3xl p-8 lg:p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="gradient-text">Need a Custom Package?</span>
            </h3>
            <p className="text-gray-300 mb-8 text-lg">
              Every business is unique. Let's discuss your specific photography needs and create a tailored solution that fits your budget and goals.
            </p>
            <Button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              size="lg"
              className="bg-gradient-to-r from-blue-400 to-purple-500 hover:from-blue-500 hover:to-purple-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-blue-400/25 transition-all duration-300"
            >
              Get Custom Quote
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;