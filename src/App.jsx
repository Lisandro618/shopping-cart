import { useState } from "react";
import ReactDOM from 'react-dom/client'
import { products } from "./data/products";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

import './components/App.css'

function App() {
  const [cart, setCart] = useState([]);

  //lista ORIGINAL intacta
  const [allProducts] = useState(products); 
  // Crea un estado para los productos filtrados
  const [filteredProducts, setFilteredProducts] = useState(products);


  // Función para agregar productos
  const addToCart = (productToAdd) => {
    setCart(prevCart => {

      // 1. Verificar si el producto ya está en el carrito
      const existingProduct = prevCart.find(item => item.id === productToAdd.id);
      
      if (existingProduct) {

        // 2. Si existe, aumentar la cantidad
        return prevCart.map(item =>
          item.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      }else{

        // 3. Si no existe, agregarlo con cantidad 1

        return [...prevCart, { ...productToAdd, quantity: 1 }];

      }
      
    });
  };



  // Función para eliminar o disminuir cantidad
  const removeFromCart = (productId) => {

    setCart(prevCart => {

      const existingProduct = prevCart.find(item => item.id === productId);
      
      if (existingProduct.quantity > 1) {

        // Disminuir cantidad si hay más de 1
        return prevCart.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );

      }

      // Eliminar si solo queda 1
      return prevCart.filter(item => item.id !== productId);

    });
  };

  const clearFromCart = (productId) => {
    
    setCart(prevCart => 
      prevCart.filter(item => item.id !== productId)
    );
  };

  // Función para manejar la búsqueda
  const handleSearch = (searchTerm) => {

    if (!searchTerm) {
      setFilteredProducts(allProducts);
      return;

    }

    const results = allProducts.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))

    );
    
    setFilteredProducts(results);
  };

  return (

<section className="flex flex-col p-8 min-h-screen bg-slate-300">

  <header className="fixed top-0 left-0 right-0 shadow-md z-40 w-full bg-blue-600">
    <h1 className="text-3xl font-bold p-4">QuickCart</h1>
  </header>
  <main className="flex flex-1 pt-20 "> 
    <div className="flex-1 mr-4"> 
      <ProductList 
        products={filteredProducts} 
        addToCart={addToCart} 
        onSearch={handleSearch}
      />
    </div>

   
      <Cart 
        cart={cart} 
        removeFromCart={removeFromCart} 
        addToCart={addToCart}
        clearFromCart={clearFromCart}
      />
 
  </main>

</section>

  );
}


ReactDOM.createRoot(document.getElementById('root')).render(<App/>)

export default App;