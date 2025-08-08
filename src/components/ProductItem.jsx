import Button from './ui/Button.jsx';

function ProductItem({ product, addToCart }) {
  return (
      <div className="relative flex flex-col shrink  bg-slate-100  h-114 w-64  border-2 rounded-lg p-4 shadow-sm text-wrap">

        <div className="flex flex-col gap-2 h-full">

          <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-2" />

          <h3 className="font-bold text-justify mb-0.5">{product.name}</h3>

          <p className="text-gray-600 truncate text-sm text-justify mb-2 whitespace-normal">{product.description}</p>
          <p className="font-bold p-1 absolute top-101 left-3">Price: ${product.price.toLocaleString()}</p>

        </div>



        <Button
        type='button' 
        onClick={() => addToCart(product)} 
        variant='primary'
        children={'Add to cart'}
        />

      </div>
  );
}

export default ProductItem;