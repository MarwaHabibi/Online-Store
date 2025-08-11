import { motion } from "framer-motion";

const ProductCard = ({ product }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-gray-800 text-white rounded-xl shadow-md overflow-hidden w-full sm:w-64 hover:shadow-lg"
    >
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-gray-400">${product.price}</p>
        <button className="mt-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded">
          Buy Now
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
