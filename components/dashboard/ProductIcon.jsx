import {
  FiTruck,
  FiHome,
  FiHeart,
  FiGrid,
  FiDollarSign,
} from "react-icons/fi";
import { FaCar, FaMotorcycle, FaPlane } from "react-icons/fa";
import { LuBadgeIndianRupee } from "react-icons/lu";

const map = {
  car: FaCar,
  bike: FaMotorcycle,
  truck: FiTruck,
  home: FiHome,
  plane: FaPlane,
  health: FiHeart,
  money: LuBadgeIndianRupee,
  dollar: FiDollarSign,
  grid: FiGrid,
};

export default function ProductIcon({ name, size = 26, className = "" }) {
  const Icon = map[name] || FiGrid;
  return <Icon size={size} className={className} />;
}
