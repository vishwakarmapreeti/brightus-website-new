// import React from 'react';
// import { Star, StarHalf } from 'lucide-react';

// const FeaturedProducts = () => {
//   const products = [
//     {
//       id: 1,
//       name: "Mate Light",
//       badge: "Best Seller",
//       badgeColor: "bg-red-500",
//       rating: 4.9,
//       reviews: 127,
//       image: "https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=400",
//       features: [
//         "7200 Lux Output",
//         "CRI 96+ True Color",
//         "RGB & Bi-Color Modes"
//       ]
//     },
//     {
//       id: 2,
//       name: "Evoke 1200",
//       badge: "New",
//       badgeColor: "bg-green-500",
//       rating: 4.8,
//       reviews: 89,
//       image: "https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg?auto=compress&cs=tinysrgb&w=400",
//       features: [
//         "RGB+W Technology",
//         "360° Color Wheel",
//         "App Control"
//       ]
//     },
//     {
//       id: 3,
//       name: "Compac 68B",
//       badge: "Popular",
//       badgeColor: "bg-blue-500",
//       rating: 4.7,
//       reviews: 203,
//       image: "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=400",
//       features: [
//         "Compact Design",
//         "Battery Powered",
//         "Quick Setup"
//       ]
//     },
//     {
//       id: 4,
//       name: "Forza 300B II",
//       badge: "Featured",
//       badgeColor: "bg-orange-500",
//       rating: 4.6,
//       reviews: 156,
//       image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400",
//       features: [
//         "3000 Lux Output",
//         "Fanless Design",
//         "DMX Control"
//       ]
//     }
//   ];

//   const renderStars = (rating: number) => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 !== 0;

//     for (let i = 0; i < fullStars; i++) {
//       stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
//     }

//     if (hasHalfStar) {
//       stars.push(<StarHalf key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
//     }

//     const remainingStars = 5 - Math.ceil(rating);
//     for (let i = 0; i < remainingStars; i++) {
//       stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
//     }

//     return stars;
//   };

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//             Featured Products
//           </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             Discover our latest professional lighting solutions designed for cinematography and photography
//           </p>
//         </div>

//         {/* Products Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {products.map((product) => (
//             <div key={product.id} className="group">
//               <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
//                 {/* Gradient Overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-[#E6B546]/5 via-transparent to-gray-100/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                
//                 {/* Badge */}
//                 <div className="absolute top-4 left-4 z-20">
//                   <span className={`${product.badgeColor} text-white px-3 py-1 rounded-full text-sm font-medium`}>
//                     {product.badge}
//                   </span>
//                 </div>

//                 {/* Product Image */}
//                 <div className="relative overflow-hidden">
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
//                   />
//                 </div>

//                 {/* Content */}
//                 <div className="p-6 relative z-10">
//                   <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#E6B546] transition-colors">
//                     {product.name}
//                   </h3>

//                   {/* Rating */}
//                   <div className="flex items-center gap-2 mb-4">
//                     <div className="flex">
//                       {renderStars(product.rating)}
//                     </div>
//                     <span className="text-gray-600 text-sm">
//                       {product.rating} ({product.reviews})
//                     </span>
//                   </div>

//                   {/* Features */}
//                   <ul className="space-y-2">
//                     {product.features.map((feature, index) => (
//                       <li key={index} className="flex items-center text-gray-600 text-sm">
//                         <div className="w-2 h-2 bg-[#E6B546] rounded-full mr-3 flex-shrink-0"></div>
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>

//                   {/* Button */}
//                   <button className="w-full mt-6 bg-gradient-to-r from-[#E6B546] to-[#d4a43d] text-white py-3 px-4 rounded-lg font-semibold hover:from-[#d4a43d] hover:to-[#c2933a] transition-all duration-300 transform group-hover:scale-105">
//                     View Details
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FeaturedProducts;