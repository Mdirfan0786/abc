import { ProductCard } from "./components/ProductCard";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <ProductCard name="iPhone 15" price="$999" />
    </div>
  );
}

export default App;
