import { Link } from 'react-router-dom';
import { ArrowRight, Truck, RefreshCw, Shield, CreditCard } from 'lucide-react';
import { Button } from '../components/common/Button';
import { ProductCard } from '../components/product/ProductCard';
import { categories, getFeaturedProducts, getNewProducts } from '../data/products';

export const HomePage = () => {
  const featuredProducts = getFeaturedProducts();
  const newProducts = getNewProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        </div>
        
        <div className="relative z-10 container-custom text-center text-white">
          <p className="text-accent font-medium tracking-widest mb-4 animate-fade-in stagger-1 opacity-0">
            ELEMENTS COLLECTION
          </p>
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up stagger-2 opacity-0">
            品质生活<br />从此刻开始
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-fade-in-up stagger-3 opacity-0">
            精心挑选的高端商品，为追求品质的你打造独特的时尚体验
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-4 opacity-0">
            <Link to="/products">
              <Button variant="accent" size="lg">
                探索商品
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/products?filter=new">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                查看新品
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-secondary/30">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: '免费配送', desc: '订单满499元免运费' },
              { icon: RefreshCw, title: '7天退换', desc: '无理由退换货' },
              { icon: Shield, title: '正品保障', desc: '100%正品保证' },
              { icon: CreditCard, title: '安全支付', desc: '多种支付方式' },
            ].map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-4 shadow-md">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-medium text-primary mb-1">{feature.title}</h3>
                <p className="text-sm text-muted">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-accent font-medium tracking-widest mb-3">浏览分类</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
              探索精彩世界
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-center font-medium text-primary group-hover:text-accent transition-colors duration-300">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-secondary/20">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-accent font-medium tracking-widest mb-3">为你精选</p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
                热门推荐
              </h2>
            </div>
            <Link to="/products?filter=featured" className="hidden md:flex items-center gap-2 text-primary hover:text-accent transition-colors duration-300">
              查看全部
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link to="/products?filter=featured">
              <Button variant="outline">查看全部</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="py-20">
        <div className="container-custom">
          <div className="relative rounded-3xl overflow-hidden">
            <div
              className="aspect-[21/9] md:aspect-[3/1] bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50 flex items-center">
                <div className="container-custom">
                  <div className="max-w-xl">
                    <p className="text-accent font-medium tracking-widest mb-4">新品上市</p>
                    <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
                      春季新品系列
                    </h2>
                    <p className="text-gray-300 mb-6">
                      轻盈面料，柔和色调，打造优雅春日造型
                    </p>
                    <Link to="/products?filter=new">
                      <Button variant="accent" size="lg">
                        立即选购
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="py-20 bg-primary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-accent font-medium tracking-widest mb-3">紧跟潮流</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white">
              新品上架
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/products?filter=new">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                查看全部新品
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
              加入会员俱乐部
            </h2>
            <p className="text-muted mb-8">
              订阅我们的邮件，第一时间获取新品资讯和专属优惠
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="输入您的邮箱地址"
                className="flex-1 px-6 py-4 bg-secondary/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/30"
              />
              <Button variant="accent" size="lg">
                订阅
              </Button>
            </form>
            <p className="text-xs text-muted mt-4">
              订阅表示您同意我们的隐私政策，可随时取消订阅
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
