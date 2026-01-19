import React from 'react';

import {
  FaBed,
  FaWater,
  FaWifi,
  FaCoffee,
  FaBath,
  FaTv,
} from "react-icons/fa";


const LuxuryLivingSection = () => {
  return (
    <div className="py-16 px-4 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-6xl mx-auto">
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-0.5 bg-amber-500"></div>
                <span className="text-amber-700 text-sm font-semibold tracking-wider">LUXURY EXPERIENCE</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Luxury Living
                <span className="block text-amber-700">At Hotel Prakash Palace</span>
              </h2>
              
              <div className="flex items-center gap-2 mt-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
                <span className="text-gray-600 text-sm ml-2">4.9/5 (1200+ guests)</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Welcome to our hotel, where each room serves as a tranquil retreat designed with your comfort in mind. 
                Whether you are traveling for business, leisure, or a romantic getaway.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Every detail has been meticulously crafted to ensure an unforgettable stay. Our rooms provide a perfect 
                blend of luxury, style, and warmth.
              </p>
            </div>

              {/* Quick Features */}
<div className="grid grid-cols-2 gap-3">
  {[
    { icon: <FaBed />, text: "Premium Bedding" },
    { icon: <FaWater />, text: "Ghat Views" },
    { icon: <FaWifi />, text: "High-speed WiFi" },
    { icon: <FaCoffee />, text: "Coffee Maker" },
    { icon: <FaBath />, text: "Luxury Bath" },
    { icon: <FaTv />, text: "Smart TV" },
  ].map((feature, i) => (
    <div
      key={i}
      className="flex items-center gap-3 p-3 rounded-lg bg-white border border-amber-100 hover:border-amber-300 transition-all hover:shadow-sm"
    >
      <div className="w-10 h-10 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center text-amber-700 text-lg">
        {feature.icon}
      </div>
      <span className="text-gray-800 font-medium text-sm">
        {feature.text}
      </span>
    </div>
  ))}
</div>



            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <button className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 hover:from-amber-500 hover:to-orange-500">
                <span>Book a Room</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </button>
              
              <button className="px-6 py-3 bg-white border-2 border-amber-200 text-gray-800 rounded-lg font-semibold hover:border-amber-400 hover:bg-amber-50 transition-all duration-300 flex items-center justify-center gap-2">
                <span>Our Rooms</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </div>

          {/* Right Image with Video Icon */}
          <div className="relative">
            {/* Main Image Container */}
            <div className="relative rounded-xl overflow-hidden shadow-2xl group cursor-pointer">
              {/* Ghat Image - Using your provided URL */}
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src="data:image/jpeg;base64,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" 
                  alt="Ganga Aarti at Varanasi Ghat - Hotel Prakash Palace View"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              {/* Dark Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
              
              {/* Video Play Button - Centered */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <button className="relative w-20 h-20 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    <div className="absolute inset-0 rounded-full border-4 border-white/20 animate-ping"></div>
                  </button>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M0 0h24v24H0z" fill="none"/>
                      <path d="M18.54 9L8.88 3.46a3.42 3.42 0 00-5.13 3v11.12A3.42 3.42 0 005.71 21a3.43 3.43 0 001.71-.46L18.54 15a3.42 3.42 0 000-5.92zm-1 4.19L7.88 18.81a1.44 1.44 0 01-1.42 0 1.42 1.42 0 01-.71-1.23V6.42a1.42 1.42 0 01.71-1.23A1.51 1.51 0 017.17 5a1.54 1.54 0 01.71.19l9.66 5.58a1.42 1.42 0 010 2.46z"/>
                    </svg>
                  </div>
                </div>
              </div>
              
             
              
             
              
              {/* Duration Badge */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-semibold">
                2:30 min
              </div>
            </div>

            {/* Info Bar Below Image */}
            <div className="mt-6 p-4 bg-white rounded-lg border border-amber-100 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Experience Video Tour</h4>
                  <p className="text-gray-600 text-xs">HD quality • 4K available • Professional audio</p>
                </div>
                
                <div className="flex items-center gap-3">
                  <button className="text-amber-700 hover:text-amber-800 text-sm font-medium flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                    Preview
                  </button>
                  
                  <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg text-sm font-medium hover:shadow-md transition-shadow">
                    Watch Full Video
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                {  label: "Prime Location", value: "Assi Ghat" },
                {  label: "Best View", value: "Panoramic" },
                {  label: "Video", value: "HD Quality" }
              ].map((stat, i) => (
                <div key={i} className="text-center p-3 bg-white rounded-lg border border-amber-100 hover:border-amber-300 transition-colors">
                  <div className="text-amber-600 text-lg mb-1">{stat.icon}</div>
                  <div className="text-gray-700 text-xs font-medium">{stat.label}</div>
                  <div className="text-gray-900 text-xs mt-1">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 pt-8 border-t border-amber-100">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-3 rounded-full border border-amber-200 mb-4">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-amber-800 font-semibold text-sm">Limited Rooms Available • Book Now for Best Rates</span>
            </div>
            <p className="text-gray-600 text-sm">Experience the perfect blend of traditional Varanasi charm with modern luxury</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuxuryLivingSection;