document.addEventListener('DOMContentLoaded', function() {
    const addToCartButton = document.getElementById('add-to-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    let total = 0;
  
    addToCartButton.addEventListener('click', function() {
      const productName = document.querySelector('.product h2').textContent;
      const productPrice = parseFloat(document.querySelector('.product p:last-child').textContent.slice(1));
  
      const cartItem = document.createElement('li');
      cartItem.classList.add('cart-item');
      cartItem.innerHTML = `
        <span>${productName} - $${productPrice}</span>
        <button class="remove-item-btn">Remove</button>
      `;
  
      const removeItemButton = cartItem.querySelector('.remove-item-btn');
      removeItemButton.addEventListener('click', function() {
        cartItemsContainer.removeChild(cartItem);
        total -= productPrice;
        cartTotal.textContent = total.toFixed(2);
      });
  
      cartItemsContainer.appendChild(cartItem);
      total += productPrice;
      cartTotal.textContent = total.toFixed(2);
    });
  });
  