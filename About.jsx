import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Target, Camera, Lightbulb } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Camera, number: '500+', label: 'Projects Completed' },
    { icon: Users, number: '200+', label: 'Happy Clients' },
    { icon: Award, number: '15+', label: 'Awards Won' },
    { icon: Clock, number: '5+', label: 'Years Experience' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Precision',
      description: 'Every shot is meticulously planned and executed to perfection.'
    },
    {
      icon: Lightbulb,
      title: 'Creativity',
      description: 'We bring fresh perspectives and innovative concepts to every project.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with clients to bring their vision to life.'
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-pink-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-2 mb-6">
              <Camera className="h-6 w-6 text-pink-300" />
              <span className="text-pink-300 font-semibold uppercase tracking-wider">About Us</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-black mb-6">
              <span className="gradient-text">Crafting Visual Stories</span>
              <br />
              <span className="text-white">That Sell</span>
            </h2>
            
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              At ProShoot Studio, we believe that great product photography is more than just taking pictures—it's about creating visual narratives that connect with your audience and drive business results.
            </p>
            
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Our team of experienced photographers and creative professionals combines technical expertise with artistic vision to deliver images that not only look stunning but also perform exceptionally in the marketplace.
            </p>

            {/* Values */}
            <div className="space-y-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-pink-400 to-purple-500 p-3 flex-shrink-0">
                    <value.icon className="w-full h-full text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                    <p className="text-gray-300">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Main Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-purple-500/20 rounded-3xl blur-xl"></div>
              <div className="relative glass-effect rounded-3xl p-6 hover-lift">
                <img  
                  alt="Professional photographer working in modern studio with advanced equipment"
                  className="w-full h-80 object-cover rounded-2xl"
                 src="https://images.unsplash.com/photo-1597848808458-046a618c5717" />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-effect rounded-2xl p-6 text-center hover-lift"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-400 to-purple-500 p-3 mx-auto mb-4">
                    <stat.icon className="w-full h-full text-white" />
                  </div>
                  <div className="text-2xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-gray-300 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="gradient-text">Meet Our Creative Team</span>
            </h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Passionate professionals dedicated to bringing your vision to life through exceptional photography.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Alex Rodriguez',
                role: 'Lead Photographer',
                image: 'Professional photographer with camera in modern studio setting'
              },
              {
                name: 'Sarah Chen',
                role: 'Creative Director',
                image: 'Creative director reviewing photos on computer in bright office'
              },
              {
                name: 'Marcus Johnson',
                role: 'Post-Production Specialist',
                image: 'Photo editor working on high-end computer with multiple monitors'
              }
            ].map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect rounded-2xl p-6 text-center hover-lift"
              >
                <div className="relative mb-6">
                  <img  
                    alt={`${member.name} - ${member.role}`}
                    className="w-32 h-32 rounded-full object-cover mx-auto"
                   src="https://images.unsplash.com/photo-1644424235476-295f24d503d9" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-500/20"></div>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{member.name}</h4>
                <p className="text-gray-300">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;