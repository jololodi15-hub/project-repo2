// Navbar toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Cart functionality
const addCartButtons = document.querySelectorAll('.add-cart');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const totalPrice = document.getElementById('total-price');
const closeCart = document.getElementById('close-cart');
const cartBtn = document.getElementById('cart-btn');
const checkoutBtn = document.getElementById('checkout-btn');

let count = 0;
let cart = [];
let total = 0;

addCartButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    const productCard = e.target.parentElement;
    const name = productCard.getAttribute('data-name');
    const price = parseFloat(productCard.getAttribute('data-price'));

    cart.push({ name, price });
    count++;
    total += price;

    cartCount.textContent = count;
    alert(`${name} added to cart!`);
  });
});

// Open cart
cartBtn.addEventListener('click', () => {
  cartItems.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price}`;
    cartItems.appendChild(li);
  });
  totalPrice.textContent = total.toFixed(2);
  cartModal.style.display = 'flex';
});

// Close cart
closeCart.addEventListener('click', () => {
  cartModal.style.display = 'none';
});

// Checkout
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  alert(`Thank you for your purchase of $${total.toFixed(2)}!`);
  cart = [];
  count = 0;
  total = 0;
  cartCount.textContent = count;
  cartModal.style.display = 'none';
});

// Close modal by clicking outside
window.addEventListener('click', (e) => {
  if (e.target === cartModal) {
    cartModal.style.display = 'none';
  }
});