// Custom Cursor (keep if you want)
const cursor = document.getElementById('custom-cursor') || document.createElement('div');
if (cursor.id === 'custom-cursor') {
    document.addEventListener('mousemove', e => {
        cursor.style.left = `${e.clientX - 19}px`;
        cursor.style.top = `${e.clientY - 19}px`;
    });
}

// Mobile Menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    if (menuOpen) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
    } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
    }
});

function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
}

// Order Modal
let currentProduct = '';

function openOrderModal(product = '') {
    currentProduct = product;
    document.getElementById('modal-title').textContent = product ? `Order ${product}` : 'Place Your Order';
    document.getElementById('order-modal').classList.remove('hidden');
    document.getElementById('order-modal').classList.add('flex');
}

function closeOrderModal() {
    document.getElementById('order-modal').classList.add('hidden');
    document.getElementById('order-modal').classList.remove('flex');
}

// WhatsApp Direct Link
function sendToWhatsApp() {
    const message = currentProduct 
        ? `Hello, I want to order ${currentProduct}. Please send me pricing and availability.` 
        : `Hello, I want to place an order for your premium Ponmo or Poultry.`;
    
    const whatsappUrl = `https://wa.me/2348121109644?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    closeOrderModal();
}

// Email Direct Link
function sendToEmail() {
    const subject = currentProduct ? `Order Request: ${currentProduct}` : "Order Request - Ponmo or Poultry";
    const body = `Hello,\n\nI would like to order ${currentProduct || 'your products'}.\n\nPlease send me pricing and delivery details.\n\nThank you.`;
    
    const mailtoUrl = `mailto:preciousbabalola543@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    closeOrderModal();
}

// Contact Modal (simple)
function openContactModal() {
    alert("Contact Options:\n\nWhatsApp: 08121109644\nEmail: preciousbabalola543@gmail.com");
}