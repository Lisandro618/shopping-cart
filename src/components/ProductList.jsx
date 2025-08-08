import ProductItem from "./ProductItem";
import SearchComponent  from "./ui/SearchComponent";
function ProductList({ products, addToCart, onSearch}) {
  return (
    <section className="w-full">     

      <div className="flex flex-row content-center gap-3">
      
        <h2 className="text-3xl text-justify font-semibold">
          Products
        </h2>
        <SearchComponent onSearch={onSearch} />
      </div>

      <p className="text-3xl text-center font-semibold">{products.length > 0 ? '' : 'No products found'}</p>

      <article className="flex flex-row border-t-2 pt-8 flex-wrap min-h-full gap-22 justify-center md:justify-start">
        
        {products.map((product) => (  
          <ProductItem key={product.id} product={product} addToCart={addToCart} />
        ))}
        
      </article>
    </section>
  );
}

export default ProductList;