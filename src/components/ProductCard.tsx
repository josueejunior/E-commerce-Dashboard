import { motion } from 'framer-motion';
import { ShoppingCart, Star, Package } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../store/useStore';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const addToCart = useStore(state => state.addToCart);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass rounded-xl overflow-hidden shadow-glass"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 glass-strong rounded-full px-3 py-1">
          <span className="text-white text-sm font-semibold">
            ${product.price}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-white font-semibold text-lg flex-1">
            {product.name}
          </h3>
          <div className="flex items-center space-x-1 text-yellow-400">
            <Star size={16} fill="currentColor" />
            <span className="text-sm text-white">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-200 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-gray-300 bg-white bg-opacity-10 px-2 py-1 rounded">
            {product.category}
          </span>
          <div className="flex items-center space-x-1 text-gray-200">
            <Package size={14} />
            <span className="text-xs">{product.stock} in stock</span>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:from-purple-600 hover:to-pink-600 transition-all"
        >
          <ShoppingCart size={18} />
          <span>Add to Cart</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;

