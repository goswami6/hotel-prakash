import React from "react";
import {
  Search,
  MapPin,
  Star,
  TrendingUp,
  Hotel,
  Utensils,
} from "lucide-react";

const PopularSearchSection = () => {
  const popularSearches = [
    "Best hotel near Assi Ghat",
    "Best restaurant near Assi Ghat",
    "Budget hotels near Assi Ghat",
    "Best hotel near Lanka, Varanasi",
    "Best hotel near BHU",
    "Budget friendly hotel near Lanka",
    "Travel companies in Varanasi",
    "Vehicle rentals in Varanasi",
  ];

  const categories = [
    { icon: <Hotel />, title: "Hotels", count: "50+" },
    { icon: <Utensils />, title: "Restaurants", count: "30+" },
    { icon: <MapPin />, title: "Prime Locations", count: "10+" },
    { icon: <TrendingUp />, title: "Budget Options", count: "40+" },
  ];

  return (
    <section className="py-10 sm:py-16 md:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-3 sm:px-4">

        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-14">
          <span className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 bg-amber-100 text-amber-700 rounded-full text-xs sm:text-sm font-semibold">
            <Search className="w-3 h-3 sm:w-4 sm:h-4" />
            Popular Searches
          </span>

          <h2 className="mt-3 sm:mt-4 md:mt-5 text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Hotel <span className="text-amber-600">Prakash Palace</span>
          </h2>

          <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-gray-600 max-w-xl mx-auto">
            Most searched hotel near Assi Ghat & BHU based on real traveler trends
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10">

          {/* Categories */}
          <div className="space-y-4 sm:space-y-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    {cat.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                      {cat.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-500">
                      Popular searches
                    </p>
                  </div>
                </div>

                <span className="text-base sm:text-lg md:text-xl font-bold text-amber-600">
                  {cat.count}
                </span>
              </div>
            ))}

            {/* Rating Card */}
            <div className="p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl bg-amber-600 text-white">
              <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-white" />
                <span className="font-semibold text-sm sm:text-base">Top Rated Hotel</span>
              </div>
              <p className="text-xl sm:text-2xl md:text-2xl font-bold">4.9 / 5.0</p>
              <p className="text-amber-100 text-xs sm:text-sm mt-1">
                Loved by travelers in Varanasi
              </p>
            </div>
          </div>

          {/* Search Keywords */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-5 md:p-6">
              <div className="flex items-center justify-between mb-4 sm:mb-5 md:mb-6">
                <h3 className="text-lg sm:text-xl md:text-xl font-bold text-gray-900">
                  Trending Search Keywords
                </h3>
                <span className="text-xs sm:text-sm text-gray-500">
                  {popularSearches.length} results
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
                {popularSearches.map((item, index) => (
                  <div
                    key={index}
                    className="p-3 sm:p-4 border rounded-lg hover:border-amber-300 hover:bg-amber-50 transition cursor-pointer"
                  >
                    <div className="flex items-start gap-2 sm:gap-3">
                      <span className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs sm:text-sm font-bold">
                        {index + 1}
                      </span>
                      <div>
                        <p className="font-medium text-gray-900 text-sm sm:text-base">
                          {item}
                        </p>
                        <span className="text-xs text-gray-500">
                          {index < 3 ? "🔥 Trending" : "⭐ Popular"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-between items-center border-t pt-4 sm:pt-5 gap-3 sm:gap-0">
                <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
                  Based on Google & travel platform search trends
                </p>
                <button className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-amber-600 text-white font-semibold text-sm sm:text-base hover:bg-amber-700">
                  View All Trends
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-10 sm:mt-14 md:mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-6 bg-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 rounded-full shadow-md">
            <span className="font-semibold text-gray-800 text-sm sm:text-base">
              Rooms Available Today
            </span>
            <button className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-amber-600 text-white font-semibold text-sm sm:text-base">
              Book Now
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PopularSearchSection;