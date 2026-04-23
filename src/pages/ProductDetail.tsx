import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  Heart, 
  Share2, 
  ShoppingCart, 
  Truck, 
  ShieldCheck, 
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  images: string[];
  category: string;
  seller: string;
  stock: number;
  sku: string;
  tags: string[];
}

interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const { addItem } = useCart();

  const reviews: Review[] = [
    { id: '1', name: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', rating: 5, date: '2024-03-10', comment: 'Absolutely love this product! The quality is amazing and it fits perfectly.', helpful: 24 },
    { id: '2', name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', rating: 4, date: '2024-03-08', comment: 'Great product, fast shipping. Would recommend!', helpful: 12 },
    { id: '3', name: 'Emily Davis', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', rating: 5, date: '2024-03-05', comment: 'Exceeded my expectations. Will definitely buy again!', helpful: 8 },
  ];

  useEffect(() => {
    const mockProduct: Product = {
      id: id || '1',
      name: 'Oversized Knit Cardigan',
      description: 'Experience ultimate comfort with our premium oversized knit cardigan. Crafted from the finest wool blend, this piece offers both warmth and style. The relaxed fit makes it perfect for layering, while the ribbed cuffs and hem add a touch of sophistication.',
      price: 89.99,
      originalPrice: 129.99,
      rating: 4.8,
      reviews: 234,
      images: [
        'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&h=800&fit=crop',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop',
      ],
      category: 'Fashion',
      seller: 'Luxe Fashion',
      stock: 45,
      sku: 'CARD-001-IVR',
      tags: ['New Arrival', 'Best Seller', 'Winter Collection'],
    };

    setProduct(mockProduct);
    setLoading(false);
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity,
        sellerId: 'seller1',
      });
      toast.success(`${product.name} added to cart!`);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    window.location.href = '/checkout';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#f53e32]"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#2b2b2b] mb-2">Product not found</h2>
          <Link to="/products" className="text-[#f53e32] hover:underline">
            Browse products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-sm text-[#777] mb-6">
          <Link to="/" className="hover:text-[#f53e32]">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/products" className="hover:text-[#f53e32]">Products</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-[#2b2b2b]">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#f7f7f8]">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedImage(prev => prev > 0 ? prev - 1 : product.images.length - 1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setSelectedImage(prev => prev < product.images.length - 1 ? prev + 1 : 0)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-[#f53e32]' : 'border-transparent'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {product.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-[#f53e32]/10 text-[#f53e32] text-xs font-semibold rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#2b2b2b] mb-2">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                  <span className="ml-2 font-medium">{product.rating}</span>
                </div>
                <span className="text-[#777]">({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold text-[#f53e32]">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-[#777] line-through">${product.originalPrice}</span>
                  <span className="px-3 py-1 bg-[#f53e32] text-white text-sm font-semibold rounded-full">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            <p className="text-[#777] leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-6 py-4 border-y border-[#e9e9e9]">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="w-10 h-10 border border-[#e9e9e9] rounded-full flex items-center justify-center hover:border-[#f53e32] hover:text-[#f53e32] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-semibold text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                  className="w-10 h-10 border border-[#e9e9e9] rounded-full flex items-center justify-center hover:border-[#f53e32] hover:text-[#f53e32] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <span className="text-[#777] text-sm">{product.stock} items available</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleAddToCart}
                className="flex-1 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold text-base"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={handleBuyNow}
                variant="outline"
                className="flex-1 py-6 border-2 border-[#2b2b2b] text-[#2b2b2b] hover:bg-[#2b2b2b] hover:text-white rounded-full font-semibold text-base"
              >
                Buy Now
              </Button>
            </div>

            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-[#777] hover:text-[#f53e32] transition-colors">
                <Heart className="w-5 h-5" />
                Add to Wishlist
              </button>
              <button className="flex items-center gap-2 text-[#777] hover:text-[#f53e32] transition-colors">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6">
              {[
                { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
                { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure' },
                { icon: RotateCcw, title: 'Easy Returns', desc: '30-day policy' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <item.icon className="w-8 h-8 mx-auto mb-2 text-[#f53e32]" />
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-[#777] text-xs">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-16">
          <TabsList className="w-full justify-start border-b border-[#e9e9e9] rounded-none bg-transparent h-auto p-0">
            {['description', 'specifications', 'reviews'].map(tab => (
              <TabsTrigger
                key={tab}
                value={tab}
                className="px-6 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-[#f53e32] data-[state=active]:text-[#f53e32] data-[state=active]:shadow-none capitalize"
              >
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <div className="max-w-3xl">
              <h3 className="text-xl font-bold text-[#2b2b2b] mb-4">Product Description</h3>
              <p className="text-[#777] leading-relaxed mb-4">
                {product.description}
              </p>
              <p className="text-[#777] leading-relaxed mb-4">
                Our oversized knit cardigan is designed with comfort and style in mind. The premium wool blend 
                ensures warmth without bulk, making it perfect for transitional weather. The relaxed silhouette 
                drapes beautifully over any outfit, while the ribbed detailing adds a refined touch.
              </p>
              <ul className="space-y-2 text-[#777]">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#f53e32] rounded-full" />
                  Premium wool blend fabric
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#f53e32] rounded-full" />
                  Oversized relaxed fit
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#f53e32] rounded-full" />
                  Ribbed cuffs and hem
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#f53e32] rounded-full" />
                  Available in multiple colors
                </li>
              </ul>
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="mt-6">
            <div className="max-w-2xl">
              <table className="w-full">
                <tbody>
                  {[
                    { label: 'SKU', value: product.sku },
                    { label: 'Category', value: product.category },
                    { label: 'Material', value: '80% Wool, 20% Acrylic' },
                    { label: 'Care Instructions', value: 'Dry clean only' },
                    { label: 'Country of Origin', value: 'Italy' },
                    { label: 'Weight', value: '450g' },
                  ].map((spec, index) => (
                    <tr key={index} className="border-b border-[#e9e9e9]">
                      <td className="py-4 text-[#777] w-1/3">{spec.label}</td>
                      <td className="py-4 font-medium">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="max-w-3xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold text-[#2b2b2b]">Customer Reviews</h3>
                  <p className="text-[#777]">Based on {product.reviews} reviews</p>
                </div>
                <Button className="bg-[#f53e32] hover:bg-[#e0352a]">Write a Review</Button>
              </div>

              <div className="space-y-6">
                {reviews.map(review => (
                  <div key={review.id} className="border-b border-[#e9e9e9] pb-6">
                    <div className="flex items-start gap-4">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="font-semibold">{review.name}</p>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-[#777] text-sm">{review.date}</span>
                        </div>
                        <p className="text-[#777] mb-3">{review.comment}</p>
                        <button className="text-sm text-[#777] hover:text-[#f53e32] transition-colors">
                          Helpful ({review.helpful})
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ProductDetail;
