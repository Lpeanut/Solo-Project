import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/product/ProductCard';
import { Button, Input } from '../components/common';
import { products, categories } from '../data/products';

export const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get('category')
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(p => p.categoryId === selectedCategory);
    }

    const filter = searchParams.get('filter');
    if (filter === 'new') {
      result = result.filter(p => p.isNew);
    } else if (filter === 'featured') {
      result = result.filter(p => p.isFeatured);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    result = result.filter(
      p => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [selectedCategory, searchParams, searchQuery, priceRange, sortBy]);

  const handleCategoryChange = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
    if (categoryId) {
      setSearchParams({ category: categoryId });
    } else {
      setSearchParams({});
    }
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setPriceRange([0, 10000]);
    setSearchQuery('');
    setSortBy('default');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen pt-20 bg-background">
      <div className="container-custom py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
              {selectedCategory
                ? categories.find(c => c.id === selectedCategory)?.name || '商品'
                : '全部商品'}
            </h1>
            <p className="text-muted">
              共 {filteredProducts.length} 件商品
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <span className="text-sm text-muted">排序:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-secondary/50 rounded-lg border-0 focus:ring-2 focus:ring-accent/30 text-sm"
              >
                <option value="default">默认排序</option>
                <option value="price-low">价格: 低到高</option>
                <option value="price-high">价格: 高到低</option>
                <option value="rating">评分最高</option>
                <option value="newest">最新上架</option>
              </select>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <SlidersHorizontal className="w-5 h-5 text-primary" />
              </button>
              <button
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
                className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
              >
                {viewMode === 'grid' ? (
                  <List className="w-5 h-5 text-primary" />
                ) : (
                  <Grid className="w-5 h-5 text-primary" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24 space-y-8">
              {/* Search */}
              <div>
                <h3 className="font-medium text-primary mb-4">搜索</h3>
                <Input
                  placeholder="搜索商品..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-medium text-primary mb-4">分类</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleCategoryChange(null)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      !selectedCategory
                        ? 'bg-accent text-white'
                        : 'hover:bg-secondary'
                    }`}
                  >
                    全部
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-accent text-white'
                          : 'hover:bg-secondary'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-medium text-primary mb-4">价格区间</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], parseInt(e.target.value)])
                    }
                    className="w-full accent-accent"
                  />
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>¥{priceRange[0]}</span>
                    <span>¥{priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Clear Filters */}
              {(selectedCategory || searchQuery || priceRange[1] < 10000) && (
                <Button variant="outline" onClick={clearFilters} className="w-full">
                  清除筛选
                </Button>
              )}
            </div>
          </aside>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="fixed inset-0 z-50 bg-black/50 md:hidden">
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-heading text-xl font-semibold">筛选</h3>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-4">分类</h4>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleCategoryChange(null)}
                        className={`px-4 py-2 rounded-full ${
                          !selectedCategory
                            ? 'bg-accent text-white'
                            : 'bg-secondary'
                        }`}
                      >
                        全部
                      </button>
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => handleCategoryChange(category.id)}
                          className={`px-4 py-2 rounded-full ${
                            selectedCategory === category.id
                              ? 'bg-accent text-white'
                              : 'bg-secondary'
                          }`}
                        >
                          {category.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-4">价格区间</h4>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) =>
                        setPriceRange([priceRange[0], parseInt(e.target.value)])
                      }
                      className="w-full accent-accent"
                    />
                    <div className="flex justify-between text-sm text-muted mt-2">
                      <span>¥{priceRange[0]}</span>
                      <span>¥{priceRange[1]}</span>
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button variant="outline" onClick={clearFilters} className="flex-1">
                      清除
                    </Button>
                    <Button variant="accent" onClick={() => setShowFilters(false)} className="flex-1">
                      应用
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Filter className="w-16 h-16 text-muted mb-4" />
                <h3 className="font-heading text-xl font-semibold text-primary mb-2">
                  未找到商品
                </h3>
                <p className="text-muted mb-6">尝试调整筛选条件</p>
                <Button variant="outline" onClick={clearFilters}>
                  清除筛选
                </Button>
              </div>
            ) : (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6'
                    : 'space-y-4'
                }
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
