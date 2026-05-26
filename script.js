const YOUR_WHATSAPP_NUMBER = "03152968155"; 

const cart = [];
const total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    updateCartUI();
}

function updateCartUI() {
    const cartItemsDiv = document.getElementById('cart-items');
    const totalPriceSpan = document.getElementById('total-price');
    
    cartItemsDiv.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="color: #888;">Cart is Empty...</p>';
    } else {
        cart.forEach((item, index) => {
            cartItemsDiv.innerHTML += `
                <div class="cart-item">
                    <span>${item.name}</span>
                    <span>Rs. ${item.price} 
                        <button class="remove-btn" onclick="removeFromCart(${index})">x</button>
                    </span>
                </div>
            `;
        });
    }
    
    totalPriceSpan.innerText = total;
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCartUI();
}

function sendOrder(event) {
    event.preventDefault(); 
    
    if (cart.length === 0) {
        alert("First add few items in cart!");
        return;
    }

    const name = document.getElementById('customer-name').value;
    const phone = document.getElementById('customer-phone').value;
    const address = document.getElementById('customer-address').value;
    
    let message = `Assalam-o-Alaikum! New Order:\n\n`;
    message += `Customer: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Address: ${address}\n\n`;
    message += `Items:\n`;
    
    cart.forEach(item => {
        message += `- ${item.name}: Rs. ${item.price}\n`;
    });
    
    message += `\nTotal Bill: Rs. ${total}`;
    
    const url = `https://wa.me/${YOUR_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    
    window.open(url, '_blank');
}

function updatePrice(id, price250, price500) {
    const select = document.getElementById(`select-${id}`);
    const priceDisplay = document.getElementById(`price-${id}`);
    const selectedValue = select.value;
    
    if (selectedValue === "250") {
        priceDisplay.innerText = "Rs. " + price250;
    } else {
        priceDisplay.innerText = "Rs. " + price500;
    }
}

function addToCartFromDropdown(name, id) {
    const select = document.getElementById(`select-${id}`);
    const priceDisplay = document.getElementById(`price-${id}`);
    
    const weight = select.value; 
    const price = parseInt(priceDisplay.innerText.replace("Rs. ", ""));
    
    cart.push({ name: `${name} (${weight}g)`, price: price });
    total += price;
    updateCartUI();
}