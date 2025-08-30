import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ExternalLink, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'lifestyle', label: 'Lifestyle' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'creative', label: 'Creative' }
  ];

  const portfolioItems = [
    {
      id: 1,
      title: 'Luxury Watch Collection',
      category: 'ecommerce',
      description: 'Clean product shots for premium timepiece brand',
      image: 'Luxury watches arranged on marble surface with dramatic lighting'
    },
    {
      id: 2,
      title: 'Artisan Coffee Brand',
      category: 'lifestyle',
      description: 'Lifestyle photography showcasing coffee culture',
      image: 'Coffee beans and brewing equipment in rustic kitchen setting'
    },
    {
      id: 3,
      title: 'Tech Gadget Campaign',
      category: 'commercial',
      description: 'High-end commercial photography for tech startup',
      image: 'Modern smartphones and accessories with futuristic lighting'
    },
    {
      id: 4,
      title: 'Fashion Accessories',
      category: 'creative',
      description: 'Creative concept shoot for fashion brand',
      image: 'Colorful fashion accessories arranged in artistic composition'
    },
    {
      id: 5,
      title: 'Skincare Products',
      category: 'ecommerce',
      description: 'Clean beauty product photography',
      image: 'Skincare bottles and jars with natural lighting and plants'
    },
    {
      id: 6,
      title: 'Gourmet Food Brand',
      category: 'lifestyle',
      description: 'Food styling and lifestyle photography',
      image: 'Gourmet food products arranged on wooden table with ingredients'
    },
    {
      id: 7,
      title: 'Electronics Campaign',
      category: 'commercial',
      description: 'Product photography for electronics retailer',
      image: 'High-tech electronics with dynamic lighting and reflections'
    },
    {
      id: 8,
      title: 'Jewelry Collection',
      category: 'creative',
      description: 'Artistic jewelry photography with creative lighting',
      image: 'Elegant jewelry pieces with dramatic shadows and reflections'
    }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  const handleViewProject = (projectTitle) => {
    toast({
      title: `🚧 ${projectTitle} details aren't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
      duration: 4000,
    });
  };

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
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
            <Eye className="h-6 w-6 text-purple-300" />
            <span className="text-purple-300 font-semibold uppercase tracking-wider">Our Portfolio</span>
          </div>
          <h2 className="text-4xl lg:text-6xl font-black mb-6">
            <span className="gradient-text">Visual Excellence</span>
            <br />
            <span className="text-white">In Every Shot</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our diverse portfolio showcasing the power of professional product photography across various industries and styles.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              variant={activeFilter === category.id ? "default" : "outline"}
              className={`rounded-full px-6 py-2 font-semibold transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-gradient-to-r from-blue-400 to-purple-500 text-white shadow-lg'
                  : 'border-white/30 text-white hover:bg-white/10'
              }`}
            >
              <Filter className="h-4 w-4 mr-2" />
              {category.label}
            </Button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => handleViewProject(item.title)}
            >
              <div className="glass-effect rounded-2xl overflow-hidden hover-lift transition-all duration-300 border border-white/10 hover:border-white/20">
                <div className="relative overflow-hidden">
                  <img  
                    alt={item.description}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                   src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-white font-bold text-lg mb-1">{item.title}</h3>
                          <p className="text-gray-300 text-sm">{item.description}</p>
                        </div>
                        <ExternalLink className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="glass-effect px-3 py-1 rounded-full text-xs font-semibold text-white capitalize">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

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
              <span className="gradient-text">Ready to Create Something Amazing?</span>
            </h3>
            <p className="text-gray-300 mb-8 text-lg">
              Let's bring your products to life with stunning photography that captures attention and drives sales.
            </p>
            <Button
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              size="lg"
              className="bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-purple-400/25 transition-all duration-300"
            >
              Start Your Project
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;