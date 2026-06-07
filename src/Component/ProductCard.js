import Button from "./Button";
function ProductCard({ name, description, price }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-2xl hover:shadow-xl transition">
      <h2 className="text-xl font-bold mb-2">{name}</h2>

      <p className="text-gray-500 mb-2">{description}</p>

      <h3 className="text-lg font-semibold text-green-600 mb-4">{price}</h3>

      
        <div className="flex gap-3">
        <Button text="Wishlist" />
        <Button text="Add To Cart" />
        <Button text="Buy Now" />
      </div>
    </div>
  );
}

export default ProductCard;
