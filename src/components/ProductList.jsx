import React, { useEffect } from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/shopCart/productSlice";
import { addtoCart } from "../features/shopCart/cartSlice";

function ProductList() {
  const dispatch = useDispatch();

  const { items: products = [], status } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === "loading" || status === "idle") {
    return (
      <>
        <Navbar />
        <p>Loading products...</p>
      </>
    );
  }

  if (status === "failed") {
    return (
      <>
        <Navbar />
        <p>Failed to load product, please try again.</p>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="product-list">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h2>
              {product.title.length > 20
                ? `${product.title.slice(0, 20)}...`
                : product.title}
            </h2>
            <p>Price : ${product.price}</p>
            <button onClick={()=> dispatch(addtoCart(product))}>Add to cart</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductList;
