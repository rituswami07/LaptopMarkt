import { Heart, ShoppingCart } from "lucide-react";

// type ProductCardProps = {
  
//   title: string;
//   price: string;
//   mrp: string;
//   discount: number;
//   image: string;
//   deliveryDate: string;
// }

type ProductCardProps = {
  product: Product;
};

// function ProductCard(prodDetails) {
function ProductCard({ product }: ProductCardProps) {
  const { title, image, price, mrp, discount, deliveryDate } = product;

  return (
    <div
      className="w-[260px] rounded-xl mt-1 border border-gray-200 bg-white p-3
                 cursor-pointer transition hover:shadow-md"
    >
      {/* Badge */}
      <span className="inline-block text-black mb-2 rounded-full border border-black px-3 py-1 text-xs font-semibold">
        New Arrival
      </span>

      {/* Image */}
      <div className="flex justify-center items-center h-40">
        <img
          src={image}
          alt={title}
          className="h-full object-contain"
        />
      </div>

      {/* Compare */}
      <div
        className="mt-2 flex items-center gap-2 text-black text-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <input type="checkbox" />
        <span>Compare</span>
      </div>

      {/* Title */}
      <h3 className="mt-2 text-sm font-medium leading-snug line-clamp-2">
        {title}
      </h3>

      {/* Price */}
      <div className="flex items-center gap-2 mt-1">
        <span className="text-lg font-bold">₹{price}</span>
        <span className="text-sm text-gray-500 line-through">₹{mrp}</span>
        
        <span className="bg-green-400 px-4 text-sm font-semibold text-white">
          {discount}% Off
        </span>
        <span className=" bg-green-400 px-2 text-xsm font-semibold text-white">
          {
            price>10000 ? <p>Pay with EMI</p> : <p>Pay with UPI</p>
          }
        </span>
      </div>


      {/* Deal */}
      <p className="mt-1 text-sm text-teal-600">
        Extra Deals Available
      </p>

      {/* Delivery */}
      <p className="mt-1 text-sm text-gray-600">
        🚚 Free delivery by <span className="font-medium">{deliveryDate}</span>
      </p>

        {/* Actions */}
      <div className="mt-3 flex justify-between items-center">
        <button className="rounded-full border p-2 hover:bg-gray-100">
          <Heart size={18} />
        </button>

        <button className="rounded-full bg-black text-white p-2 hover:bg-gray-800">
          <ShoppingCart size={18} />
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
