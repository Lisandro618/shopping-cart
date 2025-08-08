import { useState, useEffect, useRef } from 'react';
import CartItem from './CartItem';
import Button from './ui/Button.jsx';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle } from "lucide-react"; // Icono de éxito

function Cart({ cart, removeFromCart, addToCart, clearFromCart }) {

  const [isOpen, setIsOpen] = useState(false);
  const [total, setTotal] = useState({
    numeric: 0,
    formatted: '$0.00'
  });
  const [formattedItems, setFormattedItems] = useState([]);

  const [showAlert, setShowAlert] = useState(false);
  const [lastAddedItem, setLastAddedItem] = useState(null);
  const prevCartLength = useRef(cart.length); 

 useEffect(() => {
    // 1. Actualizar items formateados y total
    const updatedItems = cart.map(item => ({
      ...item,
      formattedPrice: formatCurrency(item.price, 'USD'),
      formattedSubtotal: formatCurrency(item.price * item.quantity, 'USD')
    }));

    const numericTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    setFormattedItems(updatedItems);
    const seAgrego = numericTotal > total.numeric
    setTotal({
      numeric: numericTotal,
      formatted: formatCurrency(numericTotal, 'USD')
    });

    // 2. Mostrar alerta SOLO cuando se agrega un nuevo ítem (no al modificar cantidades)
    if (seAgrego) {
      const lastItem = cart[cart.length - 1];
      setLastAddedItem(lastItem);
      setShowAlert(true);
      
      const timer = setTimeout(() => {
        setShowAlert(false);
      }, 1000);
      
      //return () => clearTimeout(timer);
    }

    prevCartLength.current = cart.length; // Actualizar referencia
  }, [cart]);



  const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD'
    }).format(amount);
  };

  return (
    <>
      {/* Alert Notification */}
      {showAlert &&(
        <div className="fixed bottom-20 right-4 z-30 w-80 animate-fade-in">
          <Alert variant="default" className="shadow-lg border-green-300 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertTitle className="text-green-800">¡Producto agregado!</AlertTitle>
            <AlertDescription className="text-green-700">
              {lastAddedItem.name} × {lastAddedItem.quantity}
            </AlertDescription>
          </Alert>
        </div>
      )}
      {/* Botón flotante para abrir el carrito */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 bg-blue-500 text-white p-5 rounded-full shadow-lg z-30 hover:bg-blue-600 transition-colors"
      >
        🛒 {cart.length > 0 && (  
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
            {cart.reduce((count, item) => count + item.quantity, 0)}
          </span>
        )}
      </button>

      {/* Overlay  */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
        ></div>
      )}

      {/* Carrito desplegable */}
      <article 
        className={`fixed top-0 right-0 h-full  min-w-75 max-full bg-gray-300 p-2.5 rounded-l-2xl border z-50 shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className='flex justify-between items-center border-b border-b-gray-100 pb-1.5'>
          <h2 className="text-2xl font-bold">Cart ({cart.reduce((count, item) => count + item.quantity, 0)})</h2>
          <Button
            type='button' 
            onClick={() => setIsOpen(false)}
            variant="text-gray-500 hover:text-black text-xl"
            children="×"
          />
        </div>
        
        {cart.length === 0 ? (
          <p className='mt-4'>Your cart is empty</p>
        ) : (        
          <div className='overflow-y-auto h-[calc(100%-120px)] mt-2'>
            {formattedItems.map((item) => (
              
              <CartItem
                key={item.id}
                item={item}
                removeFromCart={removeFromCart}
                addToCart={addToCart}
                clearFromCart={clearFromCart}
              />
            ))}
          </div>
        )}
        
        <div className="absolute bottom-4 left-0 right-0 px-4 py-2 border-t border-t-gray-100">
          <p className="font-bold text-lg">Total: {total.formatted}</p>
        </div>
      </article>
    </>
  );
}

export default Cart;