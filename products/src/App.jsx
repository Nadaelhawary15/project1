import { useEffect, useMemo, useState } from "react";
import Toolbar from "./components/Toolbar.jsx";
import Grid from "./components/Grid.jsx";

function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [activeTag, setActiveTag] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetch("/products.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load catalog");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  const tags = useMemo(() => {
    const set = new Set();
    products.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [products]);

  const visibleProducts = useMemo(() => {
    let list = products;

    if (activeTag !== "all") {
      list = list.filter((p) => p.tags.includes(activeTag));
    }

    return [...list].sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );
  }, [products, activeTag, sortOrder]);

  return (
    <>
      <header className="masthead">
        <h1 className="masthead__mark">
          Field <span>Supply</span> Co.
        </h1>
        <div className="masthead__meta">
          Catalog Vol. 4<br />
          <strong>{products.length}</strong> items in stock
        </div>
      </header>

      {status === "ready" && (
        <>
          <Toolbar
            tags={tags}
            activeTag={activeTag}
            onTagChange={setActiveTag}
            sortOrder={sortOrder}
            onSortChange={setSortOrder}
          />

          <p className="result-count">
            Showing {visibleProducts.length} of {products.length} items
            {activeTag !== "all" ? ` — aisle: ${activeTag}` : ""}
          </p>

          <Grid products={visibleProducts} />
        </>
      )}

      {status === "loading" && <div className="grid-empty">Loading catalog…</div>}

      {status === "error" && (
        <div className="grid-empty">
          Couldn't load the catalog. Check that products.json is in the public
          folder.
        </div>
      )}

      <footer className="site-footer">
        Field Supply Co. — Built with React + Vite
      </footer>
    </>
  );
}

export default App;