import { useState } from "react";
import ProductCard from "./ProductCard";
import ErrorState from "../ErrorHandler/ErrorState";
import { useGetProductsQuery, PAGE_SIZE } from "../../app/productsApi";
import "../../styles/components/Product/ProductList.css";

interface ProductListProps {
  title?: string;
}

function ProductList({ title = "Bestseller Products" }: ProductListProps) {
  const [skip, setSkip] = useState(0);
  const { data, isLoading, isFetching, isError, refetch } = useGetProductsQuery({ skip });

  const handleLoadMore = () => setSkip((prev) => prev + PAGE_SIZE);

  const hasMore = data ? data.products.length < data.total : false;

  return (
    <section className="product-list container">
      <div className="product-list__heading">
        <p className="product-list__eyebrow">Featured Products</p>
        <h2>{title.toUpperCase()}</h2>
        <p className="product-list__subtitle">
          Problems trying to resolve the conflict between
        </p>
      </div>

      {isLoading && <p className="product-list__status">Loading products…</p>}

      {isError && (
        <ErrorState message="Couldn't load products." onRetry={() => refetch()} />
      )}

      {!isError && (
        <div className="product-list__grid">
          {data?.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {hasMore && !isError && (
        <div className="product-list__load-more">
          <button onClick={handleLoadMore} disabled={isFetching}>
            {isFetching ? "Loading…" : "Load More Products"}
          </button>
        </div>
      )}
    </section>
  );
}

export default ProductList;