import Button from './ui/Button.jsx';
  const trashIcon = (
 <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
</svg>
  );

function CartItem({ item, removeFromCart, addToCart, clearFromCart }) {
  return (
    <div key={item.id} className="border-b border-b-gray-100 py-2">

      <div className="flex flex-wrap justify-between items-center gap-1.5">

            <div className=' relative flex flex-row flex-nowrap items-center gap-4 w-full max-w-md'>

              <span className='font-medium'>{item.name}</span>

              <div className="flex items-center absolute top-3 left-42 gap-2">
                 
                <Button
                type='button'
                onClick={() => removeFromCart(item.id)} 
                variant='operation'
                children={'-'}
                />
                
                <span>{item.quantity}</span>

                <Button
                type='button' 
                onClick={() => addToCart(item)} 
                variant='operation'
                children={'+'}
                />
                      
              </div>

              <Button
                type='button' 
                onClick={() => clearFromCart(item.id)} 
                variant='secondary'
                children={trashIcon}
                />

            </div>

            <span className="font-semibold "> Precio: {item.formattedSubtotal}</span>
      </div>

    </div>
  );
}

export default CartItem;