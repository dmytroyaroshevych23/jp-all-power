'use client';
import { Star, ShoppingCart, Battery, Sun, Plug, Wrench, Monitor, Toolbox, Package } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  stock: number;
  badge?: string;
  specs?: Record<string, string>;
}

interface ProductCardProps {
  product: Product;
  onClick?: (product: Product) => void;
}

const categoryIcons: Record<string, { icon: typeof Battery; color: string }> = {
  battery: { icon: Battery, color: 'text-primary' },
  inverter: { icon: Plug, color: 'text-warning' },
  solar: { icon: Sun, color: 'text-warning' },
  charger: { icon: Plug, color: 'text-energy' },
  accessory: { icon: Toolbox, color: 'text-slate-500' },
  ups: { icon: Monitor, color: 'text-primary' },
  tools: { icon: Toolbox, color: 'text-slate-600' },
};

const defaultIcon = { icon: Package, color: 'text-slate-400' };

function StarsDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={12}
          strokeWidth={1.5}
          fill={i <= Math.round(rating) ? '#F59E0B' : 'none'}
          color={i <= Math.round(rating) ? '#F59E0B' : '#CBD5E1'}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const inStock = product.stock > 0;
  const { icon: CategoryIcon, color } =
    categoryIcons[product.category.toLowerCase()] ?? defaultIcon;

  return (
    <div className="flex flex-col relative overflow-hidden bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      {product.badge && (
        <div className="absolute top-2 left-2 z-1 bg-primary text-white text-[10px] font-bold rounded-md px-2 py-0.5">
          {product.badge}
        </div>
      )}

      <div className="h-[100px] flex items-center justify-center bg-primary-50/50">
        <CategoryIcon size={36} className={color} />
      </div>

      <div className="flex flex-col gap-1.5 p-3 pt-2.5 flex-1">
        <p className="text-[13px] font-semibold text-slate-900 leading-tight line-clamp-2 m-0">
          {product.name}
        </p>

        <div className="flex items-center gap-1.5">
          <StarsDisplay rating={product.rating} />
          <span className="text-[11px] text-slate-400">
            ({product.reviews.toLocaleString('th-TH')})
          </span>
        </div>

        <p className="text-[16px] font-bold text-primary m-0">
          {formatPrice(product.price)}
        </p>

        <div className="flex items-center gap-1">
          <div
            className={`w-[7px] h-[7px] rounded-full flex-shrink-0 ${
              inStock ? 'bg-energy' : 'bg-error'
            }`}
          />
          <span
            className={`text-[11px] font-semibold ${
              inStock ? 'text-energy' : 'text-error'
            }`}
          >
            {inStock ? `มีสินค้า (${product.stock} ชิ้น)` : 'สินค้าหมด'}
          </span>
        </div>

        <button
          onClick={() => onClick?.(product)}
          disabled={!inStock}
          className={`mt-1 flex items-center justify-center gap-1.5 w-full rounded-lg py-2 text-[13px] font-semibold border-none cursor-pointer transition-all duration-200 ${
            inStock
              ? 'bg-primary text-white hover:brightness-110'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <ShoppingCart size={14} strokeWidth={2} />
          เพิ่มลงตะกร้า
        </button>
      </div>
    </div>
  );
}
