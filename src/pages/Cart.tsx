import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, CreditCard } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const cart = useStore(state => state.cart);
  const updateCartQuantity = useStore(state => state.updateCartQuantity);
  const removeFromCart = useStore(state => state.removeFromCart);
  const createOrder = useStore(state => state.createOrder);
  const cartTotal = useStore(state => state.cartTotal());
  const navigate = useNavigate();

  const handleCheckout = () => {
    createOrder();
    // Show success message (in a real app, this would navigate to a confirmation page)
    alert('Order placed successfully!');
    navigate('/');
  };

  if (cart.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-strong rounded-xl p-12 text-center max-w-md"
        >
          <ShoppingBag className="mx-auto mb-4 text-gray-300" size={64} />
          <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-gray-300 mb-6">Add some products to get started!</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/products')}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Browse Products
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-4">
        {cart.map((item, index) => (
          <motion.div
            key={item.product.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-strong rounded-xl p-4 lg:p-6"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Product Image */}
              <div className="w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {item.product.name}
                  </h3>
                  <p className="text-gray-300 text-sm mb-2">
                    {item.product.description}
                  </p>
                  <p className="text-purple-300 font-semibold">
                    ${item.product.price.toFixed(2)}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="glass rounded-lg p-2 text-white hover:bg-white hover:bg-opacity-20"
                    >
                      <Minus size={16} />
                    </motion.button>
                    
                    <span className="text-white font-semibold min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="glass rounded-lg p-2 text-white hover:bg-white hover:bg-opacity-20"
                    >
                      <Plus size={16} />
                    </motion.button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={20} />
                  </motion.button>
                </div>
              </div>

              {/* Item Total */}
              <div className="text-right sm:text-left lg:text-right">
                <p className="text-white font-bold text-xl">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-strong rounded-xl p-6 sticky top-6"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
          
          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-gray-200">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-200">
              <span>Shipping</span>
              <span className="text-green-400">Free</span>
            </div>
            <div className="flex justify-between text-gray-200">
              <span>Tax (10%)</span>
              <span>${(cartTotal * 0.1).toFixed(2)}</span>
            </div>
            <div className="border-t border-white border-opacity-20 pt-3 flex justify-between text-white font-bold text-xl">
              <span>Total</span>
              <span>${(cartTotal * 1.1).toFixed(2)}</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleCheckout}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 rounded-lg font-bold flex items-center justify-center space-x-2 hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <CreditCard size={20} />
            <span>Proceed to Checkout</span>
          </motion.button>

          <p className="text-gray-300 text-xs text-center mt-4">
            Secure checkout • Free returns • 24/7 support
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Cart;

