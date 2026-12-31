import { useState } from "react";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import FilterSidebar from "../components/FilterSidebar";

const products = [
  { id: "P00001", name: "Ceramic Bowl", price: 125, image: "/images/ceramic-bowl.jpg" },
  { id: "P00002", name: "Coffee Mug", price: 125, image: "/images/coffee-mug.jpg" },
  { id: "P00003", name: "Plant Pot", price: 150, image: "/images/plant-pot.jpg" },
  { id: "P00004", name: "Flower Vase", price: 325, image: "/images/flower-vase.jpg" },
  { id: "P00005", name: "Wall Hanging", price: 125, image: "/images/wall-hanging.jpg" },
  { id: "P00006", name: "Ceramic Plate", price: 150, image: "/images/ceramic-plate.jpg" },
  { id: "P00007", name: "Chip-Dip Bowl", price: 500, image: "/images/chip-dip-bowl.jpg" },
  { id: "P00008", name: "Spoons", price: 250, image: "/images/spoons.jpg" },
  { id: "P00009", name: "Keychain", price: 150, image: "/images/keychain.jpg" },
  { id: "P00010", name: "Engraved Plates", price: 290, image: "/images/engraved-plates.jpg" },
  { id: "P00011", name: "Bookmark", price: 100, image: "/images/bookmark.jpg" },
  { id: "P00012", name: "Olive Tray", price: 650, image: "/images/olive-tray.jpg" }
];

function Home() {
  const [page, setPage] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const perPage = 9;
  const totalPages = Math.ceil(products.length / perPage);
  const visible = products.slice((page - 1) * perPage, page * perPage);

  return (
    <Layout cartCount={cartCount}>
      <div className="shop">
        <FilterSidebar />

        <div className="content">
          <header className="banner">
            <h1>Explore Our Ceramic Collection</h1>
            <p>"Discover beautiful handcrafted ceramics, thoughtfully designed to bring art and elegance into your everyday life."</p>
          </header>

          <section className="product-grid">
            {visible.map((p) => (
              <ProductCard
                key={p.id}
                image={p.image}
                name={p.name}
                price={p.price}
                onAddToCart={() => setCartCount((count) => count + 1)}
              />
            ))}
          </section>

          <div className="pages">
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} onClick={() => setPage(i + 1)}>{i + 1}</button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Home;