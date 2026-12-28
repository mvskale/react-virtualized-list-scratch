import { useEffect, useState } from "react";
import "./App.css";
import { ListWrapper } from "./components/ListWrapper";
const DATA_URL = `${import.meta.env.BASE_URL}products-data.json`;
function App() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    console.log(DATA_URL);
    fetch(DATA_URL, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.log(error);
        }
      });
    return () => controller.abort();
  }, []);
  return (
    <main>
      {/* <section id="center">
        <h3>Product List</h3>
      </section>
      <div className="ticks"></div>
      <section id="next-steps">
        <div>Call list here</div>
      </section>
      <section id="spacer">
        <div>End of the file</div>
      </section> */}
      <ListWrapper products={products} />
    </main>
  );
}

export default App;
