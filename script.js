// Select elements
const cartSelector = '#cart';
const itemSelector = '.cart-item';
const plusButtons = document.querySelectorAll('.plus-btn');
const minusButtons = document.querySelectorAll('.minus-btn');
const quantityInputs = document.querySelectorAll('.quantity');
const deleteButtons = document.querySelectorAll('.delete-btn');
const likeButtons = document.querySelectorAll('.like-btn');
const totalPriceElement = document.querySelector('.total-price');

// Update total
function updateTotal() {
  let total = 0;
  const prices = document.querySelectorAll('.item-price');
  const quantities = document.querySelectorAll('.quantity');

  for (let i = 0; i < prices.length; i++) {
    let price = parseFloat(prices[i].textContent.replace('ksh', ''));
    let quantity = parseInt(quantities[i].value);
    total += price * quantity;
  }

  totalPriceElement.textContent = 'ksh' + total.toFixed(2);
}

// "+" buttons
plusButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const quantityInput = btn.parentElement.querySelector('.quantity');
    quantityInput.value = parseInt(quantityInput.value) + 1;
    updateTotal();
  });
});

// "-" buttons
minusButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const quantityInput = btn.parentElement.querySelector('.quantity');
    if (parseInt(quantityInput.value) > 1) {
      quantityInput.value = parseInt(quantityInput.value) - 1;
      updateTotal();
    }
  });
});

// Delete buttons
deleteButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.closest('.cart-item').remove();
    updateTotal();
  });
});

// Like buttons
likeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('liked');
  });
});

// Initialize total
updateTotal();
