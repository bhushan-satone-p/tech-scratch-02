import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';

const CommonButton = ({ text, path }) => {
  const navigate = useNavigate();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-(--primary-color) p-3 rounded-xl text-black cursor-pointer capitalize font-semibold"
      onClick={() => navigate(path)}
    >
      {text}
    </motion.button>
  );
};

export default CommonButton;
