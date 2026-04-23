import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  Star, 
  Heart, 
  ShoppingCart,
  Grid3X3,
  List
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { useCart } from '@/hooks/useCart';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  seller: string;
  tag?: string;
}

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState('newest');
  const { addItem } = useCart();

  const searchQuery = searchParams.get('search') || '';
  const categoryFilter = searchParams.get('category') || '';

  const categories = ['Fashion', 'Accessories', 'Footwear', 'Beauty', 'Electronics'];

  useEffect(() => {
    const mockProducts: Product[] = [
      { id: '1', name: 'Oversized Knit Cardigan', description: 'Premium quality knit cardigan', price: 89.99, originalPrice: 129.99, rating: 4.8, reviews: 234, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop', category: 'Fashion', seller: 'Luxe Fashion', tag: 'New' },
      { id: '2', name: 'Classic White Sneakers', description: 'Comfortable everyday sneakers', price: 129.99, rating: 4.9, reviews: 567, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop', category: 'Footwear', seller: 'Sneaker Hub', tag: 'Best Seller' },
      { id: '3', name: 'Designer Handbag', description: 'Luxury leather handbag', price: 299.99, originalPrice: 399.99, rating: 4.7, reviews: 189, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop', category: 'Accessories', seller: 'Bag Boutique', tag: 'Sale' },
      { id: '4', name: 'Silk Evening Dress', description: 'Elegant silk dress for special occasions', price: 199.99, rating: 4.6, reviews: 123, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop', category: 'Fashion', seller: 'Evening Wear Co', tag: 'New' },
      { id: '5', name: 'Gold Plated Necklace', description: '18K gold plated necklace', price: 79.99, originalPrice: 99.99, rating: 4.8, reviews: 345, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop', category: 'Accessories', seller: 'Jewelry World', tag: 'Sale' },
      { id: '6', name: 'Leather Ankle Boots', description: 'Genuine leather boots', price: 159.99, rating: 4.7, reviews: 278, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop', category: 'Footwear', seller: 'Boot Masters', tag: 'New' },
      { id: '7', name: 'Summer Floral Top', description: 'Light and breezy summer top', price: 49.99, rating: 4.5, reviews: 156, image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop', category: 'Fashion', seller: 'Summer Vibes', tag: 'New' },
      { id: '8', name: 'Premium Sunglasses', description: 'UV protection sunglasses', price: 189.99, originalPrice: 249.99, rating: 4.9, reviews: 412, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop', category: 'Accessories', seller: 'Vision Care', tag: 'Sale' },
      { id: '9', name: 'Wireless Earbuds', description: 'High-quality wireless earbuds', price: 149.99, rating: 4.6, reviews: 892, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=500&fit=crop', category: 'Electronics', seller: 'Tech Gear', tag: 'New' },
      { id: '10', name: 'Skincare Set', description: 'Complete skincare routine set', price: 89.99, originalPrice: 119.99, rating: 4.7, reviews: 234, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=500&fit=crop', category: 'Beauty', seller: 'Beauty Box', tag: 'Sale' },
      { id: '11', name: 'Running Shoes', description: 'Professional running shoes', price: 179.99, rating: 4.8, reviews: 567, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop', category: 'Footwear', seller: 'Run Fast', tag: 'Best Seller' },
      { id: '12', name: 'Leather Wallet', description: 'Genuine leather wallet', price: 59.99, rating: 4.5, reviews: 178, image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=500&fit=crop', category: 'Accessories', seller: 'Leather Craft', tag: 'New' },
    ];

    setProducts(mockProducts);
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
    }

    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (selectedRating) {
      filtered = filtered.filter(p => p.rating >= selectedRating);
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        filtered.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    setFilteredProducts(filtered);
  }, [products, searchQuery, categoryFilter, selectedCategories, priceRange, selectedRating, sortBy]);

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      sellerId: 'seller1',
    });
    toast.success(`${product.name} added to cart!`);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 500]);
    setSelectedRating(null);
    setSearchParams({});
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#f53e32]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-[#2b2b2b]">Filters</h3>
                <button onClick={clearFilters} className="text-sm text-[#f53e32] hover:underline">
                  Clear all
                </button>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-[#2b2b2b] mb-3">Categories</h4>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={() => toggleCategory(category)}
                      />
                      <span className="text-[#777] text-sm">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-[#2b2b2b] mb-3">Price Range</h4>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={500}
                  step={10}
                  className="mb-4"
                />
                <div className="flex items-center justify-between text-sm text-[#777]">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-[#2b2b2b] mb-3">Rating</h4>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <label key={rating} className="flex items-center gap-2 cursor-pointer">
                      <Checkbox
                        checked={selectedRating === rating}
                        onCheckedChange={() => setSelectedRating(selectedRating === rating ? null : rating)}
                      />
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                        <span className="text-[#777] text-sm ml-1">& Up</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#e9e9e9] rounded-full text-sm"
                  >
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>
                  <p className="text-[#777] text-sm">
                    Showing {filteredProducts.length} results
                    {searchQuery && ` for "${searchQuery}"`}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none bg-transparent border border-[#e9e9e9] rounded-full px-4 py-2 pr-10 text-sm focus:outline-none focus:border-[#f53e32]"
                    >
                      <option value="newest">Newest First</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="popular">Most Popular</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#777] pointer-events-none" />
                  </div>

                  <div className="flex items-center gap-2 border border-[#e9e9e9] rounded-full p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-full ${viewMode === 'grid' ? 'bg-[#f53e32] text-white' : 'text-[#777]'}`}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-full ${viewMode === 'list' ? 'bg-[#f53e32] text-white' : 'text-[#777]'}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center">
                <div className="w-20 h-20 bg-[#f7f7f8] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-10 h-10 text-[#777]" />
                </div>
                <h3 className="text-xl font-bold text-[#2b2b2b] mb-2">No products found</h3>
                <p className="text-[#777] mb-4">Try adjusting your filters or search query</p>
                <Button onClick={clearFilters} className="bg-[#f53e32] hover:bg-[#e0352a]">
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className={`group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}
                  >
                    <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-48' : 'aspect-[4/5]'}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {product.tag && (
                        <span className={`absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full ${
                          product.tag === 'Sale' ? 'bg-[#f53e32] text-white' :
                          product.tag === 'New' ? 'bg-[#2b2b2b] text-white' :
                          'bg-[#f53e32]/10 text-[#f53e32]'
                        }`}>
                          {product.tag}
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="absolute top-3 right-3 px-3 py-1 bg-white text-[#f53e32] text-xs font-bold rounded-full">
                          -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                        </span>
                      )}
                      <button className="absolute top-3 right-3 mt-8 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#f53e32] hover:text-white">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="p-4 flex-1">
                      <Link to={`/products/${product.id}`}>
                        <h3 className="font-semibold text-[#2b2b2b] mb-2 line-clamp-1 group-hover:text-[#f53e32] transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-[#777] text-sm mb-2 line-clamp-1">{product.seller}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-medium">{product.rating}</span>
                        </div>
                        <span className="text-[#777] text-sm">({product.reviews})</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#f53e32] text-lg">${product.price}</span>
                          {product.originalPrice && (
                            <span className="text-[#777] line-through text-sm">${product.originalPrice}</span>
                          )}
                        </div>
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="p-2 bg-[#f7f7f8] rounded-full hover:bg-[#f53e32] hover:text-white transition-colors"
                        >
                          <ShoppingCart className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
