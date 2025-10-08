import { useState } from 'react';
import { ShoppingBag, Heart, User, Search, Menu, X, Star, TrendingUp, Zap } from 'lucide-react';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['All', 'New Arrivals', 'Trending', 'Women', 'Men', 'Accessories'];

  const products = [
    {
      id: 1,
      name: 'Elegant Summer Dress',
      price: 7499,
      category: 'women',
      image: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Trending',
      rating: 4.8
    },
    {
      id: 2,
      name: 'Classic Denim Jacket',
      price: 10799,
      category: 'new',
      image: 'https://images.pexels.com/photos/1082528/pexels-photo-1082528.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'New',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Casual White Sneakers',
      price: 6649,
      category: 'accessories',
      image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Bestseller',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Premium Leather Bag',
      price: 13299,
      category: 'accessories',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Premium',
      rating: 4.9
    },
    {
      id: 5,
      name: 'Oversized Hoodie',
      price: 5819,
      category: 'trending',
      image: 'https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Trending',
      rating: 4.6
    },
    {
      id: 6,
      name: 'Tailored Blazer',
      price: 16619,
      category: 'men',
      image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Premium',
      rating: 4.8
    },
    {
      id: 7,
      name: 'Floral Maxi Skirt',
      price: 7889,
      category: 'women',
      image: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'New',
      rating: 4.7
    },
    {
      id: 8,
      name: 'Minimalist Watch',
      price: 12459,
      category: 'accessories',
      image: 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800',
      tag: 'Trending',
      rating: 4.9
    }
  ];

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory.toLowerCase().replace(' ', ''));

  return (
    <div className="min-h-screen bg-white">
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                PRENISH
              </h1>
              <nav className="hidden md:flex items-center gap-6">
                <a href="#home" className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors">Home</a>
                <a href="#collections" className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors">Collections</a>
                <a href="#trending" className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors">Trending</a>
                <a href="#about" className="text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors">About</a>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full hover:bg-slate-100 transition-all">
                <Search className="w-4 h-4 text-slate-600" />
                <span className="text-sm text-slate-600">Search</span>
              </button>
              <button className="p-2 hover:bg-slate-50 rounded-full transition-all">
                <Heart className="w-5 h-5 text-slate-700" />
              </button>
              <button className="p-2 hover:bg-slate-50 rounded-full transition-all">
                <User className="w-5 h-5 text-slate-700" />
              </button>
              <button className="relative p-2 hover:bg-slate-50 rounded-full transition-all">
                <ShoppingBag className="w-5 h-5 text-slate-700" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-slate-900 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <button
                className="md:hidden p-2"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col gap-3">
                <a href="#home" className="text-sm font-medium text-slate-700 hover:text-slate-900">Home</a>
                <a href="#collections" className="text-sm font-medium text-slate-700 hover:text-slate-900">Collections</a>
                <a href="#trending" className="text-sm font-medium text-slate-700 hover:text-slate-900">Trending</a>
                <a href="#about" className="text-sm font-medium text-slate-700 hover:text-slate-900">About</a>
              </div>
            </nav>
          )}
        </div>
      </header>

      <main className="pt-20">
        <section id="home" className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-slate-50 via-white to-slate-50">
          <div className="container mx-auto px-4 py-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-medium">
                  <Zap className="w-4 h-4" />
                  <span>New Collection 2025</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900">
                  Elevate Your
                  <span className="block bg-gradient-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
                    Style Game
                  </span>
                </h2>
                <p className="text-lg text-slate-600 max-w-lg">
                  Discover the latest trends in fashion with our carefully curated collection. From everyday essentials to statement pieces.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
                    Shop Now
                  </button>
                  <button className="px-8 py-4 bg-white border-2 border-slate-900 text-slate-900 rounded-full font-medium hover:bg-slate-50 transition-all">
                    View Collections
                  </button>
                </div>
                <div className="flex items-center gap-8 pt-4">
                  <div>
                    <div className="text-3xl font-bold text-slate-900">2000+</div>
                    <div className="text-sm text-slate-600">Products</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-slate-900">50K+</div>
                    <div className="text-sm text-slate-600">Happy Customers</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-slate-900">4.9</div>
                    <div className="text-sm text-slate-600">Rating</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="relative z-10">
                  <img
                    src="https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Fashion model"
                    className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
                  />
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-slate-900">85%</div>
                        <div className="text-sm text-slate-600">Trending Now</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-slate-200 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-slate-300 rounded-full blur-3xl opacity-50"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-3xl font-bold">Free Shipping</div>
                <div className="text-slate-300">On orders over $100</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold">Easy Returns</div>
                <div className="text-slate-300">30-day return policy</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold">Secure Payment</div>
                <div className="text-slate-300">100% protected</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold">24/7 Support</div>
                <div className="text-slate-300">Always here to help</div>
              </div>
            </div>
          </div>
        </section>

        <section id="collections" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Trending Wardrobe Collection
              </h3>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Explore our handpicked selection of the season's hottest styles
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category.toLowerCase().replace(' ', ''))}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    selectedCategory === category.toLowerCase().replace(' ', '')
                      ? 'bg-slate-900 text-white shadow-lg'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-slate-900 text-white text-xs font-medium rounded-full">
                        {product.tag}
                      </span>
                    </div>
                    <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:scale-110 transform duration-200">
                      <Heart className="w-5 h-5 text-slate-900" />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="w-full py-3 bg-white text-slate-900 rounded-full font-medium hover:bg-slate-100 transition-all">
                        Quick View
                      </button>
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="font-semibold text-slate-900 mb-2 text-lg group-hover:text-slate-700 transition-colors">
                      {product.name}
                    </h4>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-900">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium text-slate-700">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl">
                Load More Products
              </button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer h-[500px]">
                <img
                  src="https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Women's Collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-8">
                  <div>
                    <h4 className="text-3xl font-bold text-white mb-2">Women's Collection</h4>
                    <p className="text-white/90 mb-4">Elegant & sophisticated styles</p>
                    <button className="px-6 py-3 bg-white text-slate-900 rounded-full font-medium hover:bg-slate-100 transition-all">
                      Shop Women
                    </button>
                  </div>
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl group cursor-pointer h-[500px]">
                <img
                  src="https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Men's Collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-8">
                  <div>
                    <h4 className="text-3xl font-bold text-white mb-2">Men's Collection</h4>
                    <p className="text-white/90 mb-4">Sharp & contemporary looks</p>
                    <button className="px-6 py-3 bg-white text-slate-900 rounded-full font-medium hover:bg-slate-100 transition-all">
                      Shop Men
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
                Why Choose PRENISH?
              </h3>
              <p className="text-lg text-slate-600 mb-12">
                We're not just about fashion—we're about creating an experience that makes you feel confident, stylish, and uniquely you.
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h5 className="text-xl font-bold text-slate-900 mb-2">Curated Trends</h5>
                  <p className="text-slate-600">Handpicked styles from global fashion capitals</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-white" />
                  </div>
                  <h5 className="text-xl font-bold text-slate-900 mb-2">Premium Quality</h5>
                  <p className="text-slate-600">Only the finest fabrics and craftsmanship</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl hover:shadow-lg transition-all">
                  <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h5 className="text-xl font-bold text-slate-900 mb-2">Customer First</h5>
                  <p className="text-slate-600">Your satisfaction is our top priority</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-2xl font-bold mb-4">PRENISH</h4>
              <p className="text-slate-300">Elevating your style with curated fashion collections.</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Shop</h5>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Women</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Men</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Support</h5>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Newsletter</h5>
              <p className="text-slate-300 mb-4">Subscribe for exclusive offers</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-full bg-slate-800 text-white border border-slate-700 focus:outline-none focus:border-white"
                />
                <button className="px-6 py-2 bg-white text-slate-900 rounded-full font-medium hover:bg-slate-100 transition-all">
                  Join
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 PRENISH. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
