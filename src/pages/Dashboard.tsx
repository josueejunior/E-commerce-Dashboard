import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ShoppingCart, 
  Package, 
  DollarSign,
  ArrowRight,
  Star
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const products = useStore(state => state.products);
  const salesData = useStore(state => state.salesData);
  const cart = useStore(state => state.cart);
  const categorySales = useStore(state => state.categorySales);

  // Calculate metrics
  const totalRevenue = salesData.reduce((sum, day) => sum + day.revenue, 0);
  const totalOrders = salesData.reduce((sum, day) => sum + day.orders, 0);
  const totalProducts = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStockProducts = products.filter(p => p.stock < 50);

  const quickStats = [
    {
      icon: DollarSign,
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      subtext: 'Last 7 days',
      color: 'from-purple-500 to-purple-600',
      link: '/analytics',
    },
    {
      icon: ShoppingCart,
      label: 'Total Orders',
      value: totalOrders.toString(),
      subtext: 'Last 7 days',
      color: 'from-pink-500 to-pink-600',
      link: '/analytics',
    },
    {
      icon: Package,
      label: 'Products in Stock',
      value: totalProducts.toString(),
      subtext: `${lowStockProducts.length} low stock`,
      color: 'from-blue-500 to-blue-600',
      link: '/products',
    },
    {
      icon: ShoppingCart,
      label: 'Cart Items',
      value: cart.length.toString(),
      subtext: 'Ready to checkout',
      color: 'from-green-500 to-green-600',
      link: '/cart',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-xl p-6 lg:p-8"
      >
        <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
          Welcome back! 👋
        </h1>
        <p className="text-gray-200 text-lg">
          Here's what's happening with your store today
        </p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Link to={stat.link}>
                <div className="glass-strong rounded-xl p-6 h-full cursor-pointer">
                  <div className={`bg-gradient-to-br ${stat.color} p-3 rounded-lg w-fit mb-4`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <p className="text-gray-300 text-sm mb-1">{stat.label}</p>
                  <p className="text-white text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-gray-400 text-xs">{stat.subtext}</p>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Best Selling Products */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-strong rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Best Sellers</h2>
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-purple-300 hover:text-purple-200 flex items-center space-x-1"
              >
                <span className="text-sm">View All</span>
                <ArrowRight size={16} />
              </motion.button>
            </Link>
          </div>
          
          <div className="space-y-4">
            {products
              .sort((a, b) => b.sales - a.sales)
              .slice(0, 5)
              .map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-4 glass rounded-lg p-3"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white font-semibold truncate">
                      {product.name}
                    </h4>
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-gray-300">{product.sales} sales</span>
                      <span className="text-gray-500">•</span>
                      <div className="flex items-center space-x-1">
                        <Star size={12} className="text-yellow-400" fill="currentColor" />
                        <span className="text-gray-300">{product.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${product.price}</p>
                  </div>
                </motion.div>
              ))}
          </div>
        </motion.div>

        {/* Category Performance */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-strong rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Category Performance</h2>
            <Link to="/analytics">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-purple-300 hover:text-purple-200 flex items-center space-x-1"
              >
                <span className="text-sm">View Details</span>
                <ArrowRight size={16} />
              </motion.button>
            </Link>
          </div>
          
          <div className="space-y-4">
            {categorySales.map((category, index) => {
              const maxRevenue = Math.max(...categorySales.map(c => c.revenue));
              const percentage = (category.revenue / maxRevenue) * 100;
              
              return (
                <div key={category.category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-semibold">
                      {category.category}
                    </span>
                    <span className="text-gray-300 text-sm">
                      ${category.revenue.toLocaleString()}
                    </span>
                  </div>
                  <div className="glass rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                    />
                  </div>
                  <p className="text-gray-400 text-xs mt-1">
                    {category.sales} sales
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-strong rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
              <TrendingUp className="text-yellow-400" />
              <span>Low Stock Alert</span>
            </h2>
            <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full">
              {lowStockProducts.length} items
            </span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {lowStockProducts.slice(0, 3).map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ scale: 1.02 }}
                className="glass rounded-lg p-4 flex items-center space-x-3"
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-semibold text-sm truncate">
                    {product.name}
                  </h4>
                  <p className="text-yellow-400 text-xs font-semibold">
                    Only {product.stock} left
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Dashboard;

