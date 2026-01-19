import React from 'react';
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const ServicesSection = () => {
  const services = [
    {
      id: 1,
      title: "Tours & Travel",
      description: "Explore Varanasi like never before, we provide tour & travel facilities to our guests, to explore this magnificent city in efficient way.",
      image: "https://www.hotelprakashpalace.in/img/places/tour.jpg",
     
      features: ["Guided Tours", "Transportation", "Efficient Planning", "Local Experience"]
    },
    {
      id: 2,
      title: "Restaurant & Banquet",
      description: "Accommodation in Hotel Prakash Palace, Breakfast, Buffet - Lunch Global cuisine, Venue - Indoor & Outdoor available.",
      image: "https://www.hotelprakashpalace.in/img/places/Hp17.jpg",
    
      features: ["Global Cuisine", "Indoor/Outdoor Venue", "Buffet Lunch", "Breakfast Included"]
    },
    {
      id: 3,
      title: "Theme & Decorations",
      description: "Our management put their full efforts and sincerity so that they can give you awesome decoration and look for your party of your desired theme selections.",
      image: "https://www.hotelprakashpalace.in/img/places/decurationimg.png",
     
      features: ["Custom Themes", "Party Decorations", "Professional Setup", "Theme Selection"]
    },
    {
      id: 4,
      title: "Event",
      description: "Budget friendly but elegant destination & wedding package for your memorable event. Hotel prakash palace in partner with Easy connect.",
      image: "https://www.hotelprakashpalace.in/img/places/event.jpg",
      
      features: ["Wedding Packages", "Budget Friendly", "Event Planning", "Memorable Experience"]
    },
    {
      id: 5,
      title: "Corporate Booking",
      description: "Dedicated private space for about 100 people in the hotel itself, with restaurant to book your corporate meetings or any special events.",
      image: "https://www.hotelprakashpalace.in/img/places/Corpo.jpg",
     
      features: ["Private Space", "100+ Capacity", "Meeting Facilities", "Corporate Events"]
    },
    {
      id: 6,
      title: "Hotel Booking",
      description: "Explore Varanasi like never before, with the luxury stay in HOTEL PRAKASH PALACE near assi ghat, Varanasi.",
      image: "https://www.hotelprakashpalace.in/img/places/hotelbookingimg.png",
      
      features: ["Luxury Stay", "Near Assi Ghat", "Modern Amenities", "Best Hospitality"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-amber-50 py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <div className="relative">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-2">
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  One Place
                </span>
                <br />
                <span className="text-gray-800">Many Solutions</span>
              </h2>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"></div>
            </div>
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-8">
            At Hotel Prakash Palace, we offer comprehensive solutions to make your stay, event, or visit to Varanasi truly memorable
          </p>
          <div className="flex justify-center mt-6 gap-3">
            <div className="w-4 h-4 rounded-full bg-amber-500 animate-bounce"></div>
            <div className="w-4 h-4 rounded-full bg-orange-500 animate-bounce animation-delay-200"></div>
            <div className="w-4 h-4 rounded-full bg-amber-400 animate-bounce animation-delay-400"></div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <div key={service.id} className="group relative">
              {/* Main Service Card */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-full transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-gray-100">
                
                {/* Image Section */}
                <div className="relative overflow-hidden h-56">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/600x400/FFD700/FFFFFF?text=${service.title}`;
                    }}
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                    <span className="text-2xl">{service.icon}</span>
                  </div>
                  
                  {/* Title on Image */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">{service.title}</h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Description */}
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features Grid */}
                  <div className="mb-6">
                    <h4 className="text-gray-900 font-semibold mb-3 flex items-center gap-2 text-sm uppercase tracking-wider text-amber-700">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                      Key Features
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0"></div>
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-300 group-hover:from-amber-600 group-hover:to-orange-600 flex items-center justify-center gap-2">
                    Learn More
                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                    </svg>
                  </button>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-amber-400/30 rounded-2xl transition-all duration-500 pointer-events-none"></div>
              </div>

              {/* Floating Decorative Element */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-lg"></div>
            </div>
          ))}
        </div>


        {/* CTA Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ready to Experience Our Services?
            </h3>
            <p className="text-gray-600 text-lg mb-8">
              Whether it's a relaxing stay, corporate event, wedding celebration, or guided tour, 
              Hotel Prakash Palace has everything you need in one place.
            </p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
  <button className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-bold text-lg hover:shadow-xl transform hover:-translate-y-1 transition-all shadow-lg">
    <FaPhoneAlt className="text-xl" />
    Contact Us Now
  </button>

  <button className="flex items-center gap-2 bg-white text-gray-900 border-2 border-amber-500 px-8 py-3 rounded-full font-bold text-lg hover:bg-amber-50 transition-colors shadow-lg">
    <FaEnvelope className="text-xl text-amber-600" />
    Send Inquiry
  </button>
</div>
 
            <p className="text-gray-500 text-sm mt-6">
              We respond to all inquiries within 2 hours during business hours
            </p>
          </div>
        </div>

        {/* Decorative Bottom */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 text-gray-600">
            <div className="w-3 h-0.5 bg-amber-500"></div>
            <span className="text-sm font-medium">All services customizable to your needs</span>
            <div className="w-3 h-0.5 bg-orange-500"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ServicesSection;