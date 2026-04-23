import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowRight, 
  Star, 
  Play, 
  Instagram,
  Truck,
  Headphones,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

const Home: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const dealRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const blogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-content > *', {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.hero-image', {
        x: 100,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      gsap.from('.category-card', {
        scrollTrigger: {
          trigger: categoriesRef.current,
          start: 'top 80%',
        },
        rotateY: -90,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.product-card', {
        scrollTrigger: {
          trigger: productsRef.current,
          start: 'top 80%',
        },
        y: 80,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.deal-content > *', {
        scrollTrigger: {
          trigger: dealRef.current,
          start: 'top 70%',
        },
        x: -50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.testimonial-card', {
        scrollTrigger: {
          trigger: testimonialsRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.blog-card', {
        scrollTrigger: {
          trigger: blogRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      });
    });

    return () => ctx.revert();
  }, []);

  const categories = [
    { name: 'Fashion', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop', count: '1,234' },
    { name: 'Accessories', image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=500&fit=crop', count: '856' },
    { name: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop', count: '642' },
    { name: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=500&fit=crop', count: '423' },
  ];

  const products = [
    { id: 1, name: 'Oversized Knit Cardigan', price: 89.99, originalPrice: 129.99, rating: 4.8, reviews: 234, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop', tag: 'New' },
    { id: 2, name: 'Classic White Sneakers', price: 129.99, rating: 4.9, reviews: 567, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop', tag: 'Best Seller' },
    { id: 3, name: 'Designer Handbag', price: 299.99, originalPrice: 399.99, rating: 4.7, reviews: 189, image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop', tag: 'Sale' },
    { id: 4, name: 'Silk Evening Dress', price: 199.99, rating: 4.6, reviews: 123, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop', tag: 'New' },
    { id: 5, name: 'Gold Plated Necklace', price: 79.99, originalPrice: 99.99, rating: 4.8, reviews: 345, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=500&fit=crop', tag: 'Sale' },
    { id: 6, name: 'Leather Ankle Boots', price: 159.99, rating: 4.7, reviews: 278, image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop', tag: 'New' },
    { id: 7, name: 'Summer Floral Top', price: 49.99, rating: 4.5, reviews: 156, image: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400&h=500&fit=crop', tag: 'New' },
    { id: 8, name: 'Premium Sunglasses', price: 189.99, originalPrice: 249.99, rating: 4.9, reviews: 412, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=500&fit=crop', tag: 'Sale' },
  ];

  const testimonials = [
    { name: 'Sarah Johnson', role: 'Fashion Blogger', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', rating: 5, text: 'Absolutely love the quality and style! Fast shipping and excellent customer service. Will definitely shop here again.' },
    { name: 'Michael Chen', role: 'Verified Buyer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', rating: 5, text: 'The best online shopping experience I\'ve had. The products are exactly as described and the prices are unbeatable.' },
    { name: 'Emily Davis', role: 'Loyal Customer', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', rating: 5, text: 'Amazing collection! I found exactly what I was looking for. The return process was also super smooth.' },
  ];

  const blogs = [
    { title: '10 Summer Fashion Trends You Need to Know', date: 'Mar 15, 2024', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=300&fit=crop', category: 'Fashion' },
    { title: 'How to Style Your Accessories Like a Pro', date: 'Mar 12, 2024', image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400&h=300&fit=crop', category: 'Style Guide' },
    { title: 'The Ultimate Guide to Sustainable Fashion', date: 'Mar 10, 2024', image: 'https://images.unsplash.com/photo-1558171813-4c088753af8f?w=400&h=300&fit=crop', category: 'Sustainability' },
  ];

  const instagramImages = [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&h=300&fit=crop',
  ];

  const addToCart = (product: typeof products[0]) => {
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="pt-20">
      <section ref={heroRef} className="relative min-h-[90vh] bg-gradient-to-br from-[#f7f7f8] via-white to-[#f7f7f8] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#f53e32]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#f53e32]/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="hero-content space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f53e32]/10 rounded-full">
                <span className="w-2 h-2 bg-[#f53e32] rounded-full animate-pulse" />
                <span className="text-[#f53e32] font-medium text-sm uppercase tracking-wider">Flat 30% Discount</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2b2b2b] leading-tight">
                Explore Fresh <span className="text-[#f53e32]">Fashion</span> & Accessories
              </h1>
              
              <p className="text-[#777] text-lg max-w-md leading-relaxed">
                Discover the latest trends with our premium collection. Quality meets style in every piece we curate.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/products">
                  <Button className="px-8 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold text-base group transition-all duration-300">
                    Shop Now
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/products?new=true">
                  <Button variant="outline" className="px-8 py-6 border-2 border-[#2b2b2b] text-[#2b2b2b] hover:bg-[#2b2b2b] hover:text-white rounded-full font-semibold text-base transition-all duration-300">
                    New Arrivals
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <p className="text-3xl font-bold text-[#2b2b2b]">50K+</p>
                  <p className="text-[#777] text-sm">Happy Customers</p>
                </div>
                <div className="w-px h-12 bg-[#e9e9e9]" />
                <div>
                  <p className="text-3xl font-bold text-[#2b2b2b]">10K+</p>
                  <p className="text-[#777] text-sm">Products</p>
                </div>
                <div className="w-px h-12 bg-[#e9e9e9]" />
                <div>
                  <p className="text-3xl font-bold text-[#2b2b2b]">4.9</p>
                  <p className="text-[#777] text-sm">Rating</p>
                </div>
              </div>
            </div>

            <div className="hero-image relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop"
                  alt="Fashion Model"
                  className="w-full max-w-lg mx-auto rounded-3xl shadow-2xl"
                />
                
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl animate-bounce">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#f53e32]/10 rounded-full flex items-center justify-center">
                      <Star className="w-6 h-6 text-[#f53e32] fill-[#f53e32]" />
                    </div>
                    <div>
                      <p className="font-bold text-[#2b2b2b]">4.9 Rating</p>
                      <p className="text-[#777] text-sm">Based on 10k+ reviews</p>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg">
                  <p className="text-[#f53e32] font-bold text-lg">From $199</p>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border-2 border-[#f53e32]/10 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-[#f53e32]/5 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      <section ref={categoriesRef} className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2b2b2b] mb-4">Shop by Category</h2>
            <p className="text-[#777] max-w-md mx-auto">Explore our curated collections across different categories</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/products?category=${category.name.toLowerCase()}`}
                className="category-card group relative overflow-hidden rounded-2xl aspect-[4/5]"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-bold text-xl mb-1">{category.name}</h3>
                  <p className="text-white/80 text-sm">{category.count} Products</p>
                </div>
                <div className="absolute inset-0 bg-[#f53e32]/0 group-hover:bg-[#f53e32]/20 transition-colors duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section ref={productsRef} className="py-20 bg-[#f7f7f8]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2b2b2b] mb-2">New Arrivals</h2>
              <p className="text-[#777]">Check out our latest additions</p>
            </div>
            <Link to="/products">
              <Button variant="outline" className="border-[#2b2b2b] text-[#2b2b2b] hover:bg-[#2b2b2b] hover:text-white rounded-full group">
                View All
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="product-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative aspect-[4/5] overflow-hidden">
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
                  <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-3 left-3 right-3 py-3 bg-white/90 backdrop-blur-sm text-[#2b2b2b] font-semibold rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#f53e32] hover:text-white"
                  >
                    Add to Cart
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#2b2b2b] mb-2 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                    <span className="text-[#777] text-sm">({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#f53e32] text-lg">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-[#777] line-through text-sm">${product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[500px] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1080&fit=crop"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-woman-modeling-in-a-fashion-show-4298-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <button 
            onClick={() => toast.info('Video playback coming soon!')}
            className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group hover:bg-[#f53e32] hover:scale-110 transition-all duration-300"
          >
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </button>
        </div>
      </section>

      <section ref={dealRef} className="py-20 bg-gradient-to-r from-[#f53e32]/5 to-[#f53e32]/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="deal-content space-y-6">
              <span className="inline-block px-4 py-2 bg-[#f53e32] text-white text-sm font-semibold rounded-full uppercase tracking-wider">
                Limited Time Offer
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2b2b2b]">
                Deal of the Day
              </h2>
              <p className="text-[#777] text-lg max-w-md">
                Grab this exclusive deal before it's gone. Premium quality at unbeatable prices.
              </p>
              
              <div className="flex gap-4">
                {[
                  { value: '02', label: 'Days' },
                  { value: '18', label: 'Hours' },
                  { value: '45', label: 'Mins' },
                  { value: '30', label: 'Secs' },
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl flex items-center justify-center shadow-lg mb-2">
                      <span className="text-2xl sm:text-3xl font-bold text-[#f53e32]">{item.value}</span>
                    </div>
                    <span className="text-[#777] text-xs sm:text-sm">{item.label}</span>
                  </div>
                ))}
              </div>

              <Link to="/products?deals=true">
                <Button className="px-8 py-6 bg-[#f53e32] hover:bg-[#e0352a] text-white rounded-full font-semibold text-base mt-4">
                  Shop Now
                </Button>
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=600&fit=crop"
                alt="Deal Product"
                className="w-full max-w-md mx-auto rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                <p className="text-[#777] text-sm mb-1">Starting from</p>
                <p className="text-3xl font-bold text-[#f53e32]">$99.99</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={testimonialsRef} className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#2b2b2b] mb-4">What Our Customers Say</h2>
            <p className="text-[#777] max-w-md mx-auto">Real reviews from our satisfied customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card bg-[#f7f7f8] p-8 rounded-3xl">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-[#2b2b2b] mb-6 leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#2b2b2b]">{testimonial.name}</p>
                    <p className="text-[#777] text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={blogRef} className="py-20 bg-[#f7f7f8]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#2b2b2b] mb-2">Latest from Blog</h2>
              <p className="text-[#777]">Fashion tips, trends, and more</p>
            </div>
            <Link to="/blog">
              <Button variant="outline" className="border-[#2b2b2b] text-[#2b2b2b] hover:bg-[#2b2b2b] hover:text-white rounded-full group">
                View All
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogs.map((blog, index) => (
              <Link key={index} to="/blog" className="blog-card group">
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-white text-[#2b2b2b] text-xs font-semibold rounded-full">
                    {blog.category}
                  </span>
                </div>
                <p className="text-[#777] text-sm mb-2">{blog.date}</p>
                <h3 className="font-semibold text-[#2b2b2b] text-lg group-hover:text-[#f53e32] transition-colors line-clamp-2">
                  {blog.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
              { icon: Headphones, title: '24/7 Support', desc: 'Contact us anytime' },
              { icon: RefreshCw, title: 'Easy Returns', desc: '30-day return policy' },
              { icon: ShieldCheck, title: 'Secure Payment', desc: '100% secure checkout' },
            ].map((service, index) => (
              <div key={index} className="flex items-center gap-4 group">
                <div className="w-14 h-14 bg-[#f7f7f8] rounded-xl flex items-center justify-center group-hover:bg-[#f53e32] transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-[#f53e32] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="font-semibold text-[#2b2b2b]">{service.title}</h4>
                  <p className="text-[#777] text-sm">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="grid grid-cols-5 gap-0">
          {instagramImages.map((image, index) => (
            <a
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src={image}
                alt={`Instagram ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#f53e32]/0 group-hover:bg-[#f53e32]/60 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-300" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
