import { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';

const AllProducts = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'led', name: 'LED Panels' },
    { id: 'cob', name: 'COB Lights' },
    { id: 'rgb', name: 'RGB Lights' },
    { id: 'accessories', name: 'Accessories' }
  ];

  const products = [
    {
      id: 1,
      name: "Forza 60B",
      category: 'cob',
      price: "$299",
      image: "https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg?auto=compress&cs=tinysrgb&w=400",
      specs: "60W Bi-Color COB"
    },
    {
      id: 2,
      name: "Pavotube II 6C",
      category: 'rgb',
      price: "$179",
      image: "https://images.pexels.com/photos/3184405/pexels-photo-3184405.jpeg?auto=compress&cs=tinysrgb&w=400",
      specs: "RGB Tube Light"
    },
    {
      id: 3,
      name: "Astra 1x1 Bi-Color",
      category: 'led',
      price: "$399",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400",
      specs: "100W LED Panel"
    },
    {
      id: 4,
      name: "Softbox 60cm",
      category: 'accessories',
      price: "$89",
      image: "https://images.pexels.com/photos/3062541/pexels-photo-3062541.jpeg?auto=compress&cs=tinysrgb&w=400",
      specs: "Light Modifier"
    },
    {
      id: 5,
      name: "Forza 300B II",
      category: 'cob',
      price: "$699",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400",
      specs: "300W Bi-Color COB"
    },
    {
      id: 6,
      name: "Pavotube II 15C",
      category: 'rgb',
      price: "$279",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400",
      specs: "RGB Tube Light"
    }
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">All Products</h2>
          <p className="text-xl text-gray-600">Complete range of professional lighting equipment</p>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 gap-4">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-[#E6B546] text-white'
                    : 'bg-white text-gray-600 hover:bg-[#E6B546]/10'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-4">
            <div className="flex bg-white rounded-lg p-1 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-[#E6B546] text-white' : 'text-gray-600'}`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-[#E6B546] text-white' : 'text-gray-600'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg text-gray-600 hover:text-[#E6B546] transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1 lg:grid-cols-2'
        }`}>
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className={`${
                    viewMode === 'grid' ? 'w-full h-48' : 'w-full lg:w-64 h-48 lg:h-full'
                  } object-cover group-hover:scale-110 transition-transform duration-300`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#E6B546] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{product.specs}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-[#E6B546]">{product.price}</span>
                  <button className="px-4 py-2 bg-[#E6B546] text-white rounded-lg hover:bg-[#d4a43d] transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllProducts;