// Checkout Page JavaScript for Marrakech Food Delivery

class CheckoutManager {
  constructor() {
    this.orderData = null;
    this.init();
  }

  init() {
    this.loadOrderSummary();
    this.setupFormValidation();
    this.setupFormSubmission();
    this.loadCustomerData();
  }

  loadOrderSummary() {
    if (!cartManager.validateCart()) {
      window.location.href = 'menu.html';
      return;
    }

    this.orderData = cartManager.getCartForCheckout();
    this.displayOrderSummary();
  }

  displayOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    const orderSubtotal = document.getElementById('order-subtotal');
    const orderTotal = document.getElementById('order-total');

    if (!orderItemsContainer || !this.orderData) return;

    // Display order items
    orderItemsContainer.innerHTML = this.orderData.items.map(item => `
      <div class="flex justify-between items-center py-2 border-b">
        <div class="flex-1">
          <span class="font-medium">${item.name}</span>
          <span class="text-gray-500 text-sm ml-2">x${item.quantity}</span>
        </div>
        <span class="font-semibold">${MarrakechFood.formatCurrency(item.price * item.quantity)}</span>
      </div>
    `).join('');

    // Update totals
    if (orderSubtotal) {
      orderSubtotal.textContent = MarrakechFood.formatCurrency(this.orderData.subtotal);
    }

    if (orderTotal) {
      orderTotal.textContent = MarrakechFood.formatCurrency(this.orderData.total);
    }
  }

  loadCustomerData() {
    const userPreferences = StorageManager.getUserPreferences();
    
    if (userPreferences.customerInfo) {
      const { fullName, whatsapp, address } = userPreferences.customerInfo;
      
      if (fullName) document.getElementById('fullName').value = fullName;
      if (whatsapp) document.getElementById('whatsapp').value = whatsapp.replace('+212', '');
      if (address) document.getElementById('address').value = address;
    }
  }

  setupFormValidation() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    // Real-time validation
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });

    // Phone number formatting
    const phoneInput = document.getElementById('whatsapp');
    if (phoneInput) {
      phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
          value = value.slice(0, 10);
        }
        e.target.value = value;
      });
    }
  }

  validateField(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    let isValid = true;
    let errorMessage = '';

    // Required field validation
    if (field.hasAttribute('required') && !field.value.trim()) {
      isValid = false;
      errorMessage = `Please enter your ${field.name.replace(/([A-Z])/g, ' $1').toLowerCase()}`;
    }

    // Specific field validations
    switch (field.name) {
      case 'fullName':
        if (field.value.trim().length < 3) {
          isValid = false;
          errorMessage = 'Name must be at least 3 characters long';
        }
        break;

      case 'whatsapp':
        const phoneValue = field.value.replace(/\D/g, '');
        if (phoneValue.length < 9 || phoneValue.length > 10) {
          isValid = false;
          errorMessage = 'Please enter a valid Moroccan phone number';
        }
        break;

      case 'address':
        if (field.value.trim().length < 10) {
          isValid = false;
          errorMessage = 'Please enter a complete delivery address';
        }
        break;
    }

    // Show or hide error
    if (errorElement) {
      if (!isValid) {
        errorElement.textContent = errorMessage;
        errorElement.classList.remove('hidden');
        field.classList.add('border-red-500');
      } else {
        errorElement.classList.add('hidden');
        field.classList.remove('border-red-500');
      }
    }

    return isValid;
  }

  clearFieldError(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
      errorElement.classList.add('hidden');
    }
    field.classList.remove('border-red-500');
  }

  setupFormSubmission() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.processOrder();
    });
  }

  processOrder() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    // Validate all fields
    const requiredFields = form.querySelectorAll('input[required], textarea[required]');
    let isFormValid = true;

    requiredFields.forEach(field => {
      if (!this.validateField(field)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      MarrakechFood.showNotification('Please fill in all required fields correctly', 'error');
      return;
    }

    // Collect form data
    const formData = new FormData(form);
    const customerInfo = {
      fullName: formData.get('fullName').trim(),
      whatsapp: '+212' + formData.get('whatsapp').replace(/\D/g, ''),
      address: formData.get('address').trim(),
      notes: formData.get('notes')?.trim() || ''
    };

    // Save customer preferences
    const userPreferences = StorageManager.getUserPreferences();
    userPreferences.customerInfo = customerInfo;
    StorageManager.setUserPreferences(userPreferences);

    // Create order
    const order = this.createOrder(customerInfo);
    
    // Save order
    this.saveOrder(order);
    
    // Clear cart
    cartManager.clearCart();
    
    // Redirect to success page
    window.location.href = `order-success.html?orderId=${order.orderId}`;
  }

  createOrder(customerInfo) {
    const orderId = this.generateOrderId();
    const timestamp = new Date().toISOString();

    return {
      orderId: orderId,
      customer: customerInfo,
      items: this.orderData.items,
      subtotal: this.orderData.subtotal,
      deliveryFee: this.orderData.deliveryFee,
      total: this.orderData.total,
      status: 'pending',
      timestamp: timestamp,
      estimatedDelivery: this.calculateEstimatedDelivery(timestamp)
    };
  }

  generateOrderId() {
    const date = new Date();
    const dateStr = date.getFullYear().toString() + 
                   (date.getMonth() + 1).toString().padStart(2, '0') + 
                   date.getDate().toString().padStart(2, '0');
    const randomStr = Math.random().toString(36).substr(2, 6).toUpperCase();
    return `MF${dateStr}${randomStr}`;
  }

  calculateEstimatedDelivery(orderTime) {
    const deliveryTime = new Date(orderTime);
    deliveryTime.setMinutes(deliveryTime.getMinutes() + 30); // 30 minutes delivery
    return deliveryTime.toISOString();
  }

  saveOrder(order) {
    const orders = StorageManager.getOrders();
    orders.unshift(order); // Add to beginning
    StorageManager.setOrders(orders);
    StorageManager.setCurrentOrder(order);
  }

  // WhatsApp integration
  sendToWhatsApp() {
    if (!this.validateFormForWhatsApp()) {
      return;
    }

    const form = document.getElementById('checkout-form');
    const formData = new FormData(form);
    
    const customerInfo = {
      fullName: formData.get('fullName').trim(),
      whatsapp: '+212' + formData.get('whatsapp').replace(/\D/g, ''),
      address: formData.get('address').trim(),
      notes: formData.get('notes')?.trim() || ''
    };

    const message = this.createWhatsAppMessage(customerInfo);
    const whatsappUrl = `https://wa.me/212600000000?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  }

  validateFormForWhatsApp() {
    const form = document.getElementById('checkout-form');
    if (!form) return false;

    const requiredFields = ['fullName', 'whatsapp', 'address'];
    let isValid = true;

    requiredFields.forEach(fieldName => {
      const field = document.getElementById(fieldName);
      if (field && !this.validateField(field)) {
        isValid = false;
      }
    });

    if (!isValid) {
      MarrakechFood.showNotification('Please fill in all required fields', 'error');
    }

    return isValid;
  }

  createWhatsAppMessage(customerInfo) {
    let message = `🍽️ *NEW ORDER - MARRAKECH FOOD DELIVERY*\n\n`;
    message += `📋 *Order Details:*\n`;
    message += `Order ID: ${this.generateOrderId()}\n`;
    message += `Time: ${new Date().toLocaleString()}\n\n`;

    message += `👤 *Customer Information:*\n`;
    message += `Name: ${customerInfo.fullName}\n`;
    message += `Phone: ${customerInfo.whatsapp}\n`;
    message += `Address: ${customerInfo.address}\n`;
    
    if (customerInfo.notes) {
      message += `Notes: ${customerInfo.notes}\n`;
    }

    message += `\n🛒 *Order Items:*\n`;
    this.orderData.items.forEach(item => {
      message += `• ${item.name} x${item.quantity} - ${MarrakechFood.formatCurrency(item.price * item.quantity)}\n`;
    });

    message += `\n💰 *Payment Summary:*\n`;
    message += `Subtotal: ${MarrakechFood.formatCurrency(this.orderData.subtotal)}\n`;
    message += `Delivery Fee: ${MarrakechFood.formatCurrency(this.orderData.deliveryFee)}\n`;
    message += `Total: ${MarrakechFood.formatCurrency(this.orderData.total)}\n\n`;

    message += `🚀 *Status:* Pending confirmation\n`;
    message += `⏰ *Estimated Delivery:* 30 minutes\n\n`;
    message += `Thank you for choosing Marrakech Food Delivery! 🌟`;

    return message;
  }
}

// Initialize checkout manager
document.addEventListener('DOMContentLoaded', () => {
  window.checkoutManager = new CheckoutManager();
});

// Global functions for HTML onclick handlers
function sendToWhatsApp() {
  if (window.checkoutManager) {
    window.checkoutManager.sendToWhatsApp();
  }
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CheckoutManager;
}