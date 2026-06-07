import ProductCard from "./Component/ProductCard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
         Tailwind Props Store
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <ProductCard
          name="iPhone 14"
          price="2000$"
          description="Latest Apple smartphone"
        />

        <ProductCard
          name="Samsung S23"
          price="1800$"
          description="Powerful Android phone"
        />

        <ProductCard
          name="Dell Laptop"
          price="1200$"
          description="For coding & work"
        />
      </div>
    </div>
  );
}

export default App;
