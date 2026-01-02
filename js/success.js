// Order Success Page JavaScript for Marrakech Food Delivery

class SuccessManager {
  constructor() {
    this.order = null;
    this.init();
  }

  init() {
    this.loadOrder();
    this.displayOrderDetails();
    this.startOrderTracking();
    this.setupConfetti();
    this.setupActionButtons();
  }

  loadOrder() {
    // Try to get order from URL parameter first
    const urlOrderId = MarrakechFood.getUrlParameter('orderId');
    
    if (urlOrderId) {
      const orders = StorageManager.getOrders();
      this.order = orders.find(o => o.orderId === urlOrderId);
    }
    
    // Fallback to current order
    if (!this.order) {
      this.order = StorageManager.getCurrentOrder();
    }

    if (!this.order) {
      // Redirect to home if no order found
      MarrakechFood.showNotification('No order found', 'error');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 2000);
      return;
    }
  }

  displayOrderDetails() {
    if (!this.order) return;

    // Order Information
    const orderInfo = document.getElementById('order-info');
    if (orderInfo) {
      orderInfo.innerHTML = `
        <p><strong>Order ID:</strong> ${this.order.orderId}</p>
        <p><strong>Time:</strong> ${new Date(this.order.timestamp).toLocaleString()}</p>
        <p><strong>Status:</strong> <span class="text-yellow-600 font-semibold">${this.formatStatus(this.order.status)}</span></p>
        <p><strong>Payment:</strong> Cash on Delivery</p>
      `;
    }

    // Delivery Information
    const deliveryInfo = document.getElementById('delivery-info');
    if (deliveryInfo) {
      deliveryInfo.innerHTML = `
        <p><strong>Name:</strong> ${this.order.customer.fullName}</p>
        <p><strong>Phone:</strong> ${this.order.customer.whatsapp}</p>
        <p><strong>Address:</strong> ${this.order.customer.address}</p>
        ${this.order.customer.notes ? `<p><strong>Notes:</strong> ${this.order.customer.notes}</p>` : ''}
      `;
    }

    // Order Items
    const orderItems = document.getElementById('order-items');
    if (orderItems) {
      orderItems.innerHTML = this.order.items.map(item => `
        <div class="flex justify-between items-center py-2">
          <div>
            <span class="font-medium">${item.name}</span>
            <span class="text-gray-500 text-sm ml-2">x${item.quantity}</span>
          </div>
          <span class="font-semibold">${MarrakechFood.formatCurrency(item.price * item.quantity)}</span>
        </div>
      `).join('');
    }

    // Order Total
    const orderTotal = document.getElementById('order-total');
    if (orderTotal) {
      orderTotal.textContent = MarrakechFood.formatCurrency(this.order.total);
    }
  }

  startOrderTracking() {
    this.updateOrderStatus();
    
    // Simulate order progress
    const statusProgression = ['preparing', 'ready', 'delivered'];
    let currentStatusIndex = 0;

    const progressInterval = setInterval(() => {
      if (currentStatusIndex < statusProgression.length) {
        this.order.status = statusProgression[currentStatusIndex];
        this.updateOrderStatus();
        this.updateOrderInStorage();
        currentStatusIndex++;
      } else {
        clearInterval(progressInterval);
      }
    }, 10000); // Update every 10 seconds for demo
  }

  updateOrderStatus() {
    const statusText = document.getElementById('status-text');
    const statusIndicator = document.getElementById('status-indicator');
    const progressBar = document.getElementById('progress-bar');
    const estimatedTime = document.getElementById('estimated-time');

    if (!statusText || !statusIndicator || !progressBar) return;

    const statusConfig = this.getStatusConfig(this.order.status);
    
    // Update status text and indicator
    statusText.textContent = statusConfig.text;
    statusIndicator.className = `w-4 h-4 ${statusConfig.color} rounded-full mr-3 animate-pulse`;
    
    // Update progress bar
    progressBar.style.width = `${statusConfig.progress}%`;
    
    // Update estimated time
    if (estimatedTime) {
      estimatedTime.textContent = statusConfig.estimatedTime;
    }

    // Update status steps
    this.updateStatusSteps();
  }

  updateStatusSteps() {
    const steps = ['order-received', 'preparing', 'ready', 'delivered'];
    const currentStepIndex = steps.indexOf(this.order.status);

    steps.forEach((step, index) => {
      const stepElement = document.getElementById(`step-${step}`);
      if (stepElement) {
        if (index <= currentStepIndex) {
          stepElement.className = 'w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-1 status-step active';
        } else {
          stepElement.className = 'w-8 h-8 bg-gray-300 text-white rounded-full flex items-center justify-center mx-auto mb-1';
        }
      }
    });
  }

  getStatusConfig(status) {
    const configs = {
      pending: {
        text: 'Order Received',
        color: 'bg-yellow-500',
        progress: 25,
        estimatedTime: 'Est. 30 mins'
      },
      preparing: {
        text: 'Preparing your order',
        color: 'bg-blue-500',
        progress: 50,
        estimatedTime: 'Est. 20 mins'
      },
      ready: {
        text: 'Ready for delivery',
        color: 'bg-green-500',
        progress: 75,
        estimatedTime: 'Est. 10 mins'
      },
      delivered: {
        text: 'Order delivered',
        color: 'bg-green-600',
        progress: 100,
        estimatedTime: 'Completed'
      }
    };

    return configs[status] || configs.pending;
  }

  formatStatus(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  updateOrderInStorage() {
    const orders = StorageManager.getOrders();
    const orderIndex = orders.findIndex(o => o.orderId === this.order.orderId);
    
    if (orderIndex > -1) {
      orders[orderIndex] = this.order;
      StorageManager.setOrders(orders);
    }
    
    StorageManager.setCurrentOrder(this.order);
  }

  setupConfetti() {
    // Simple confetti effect
    this.createConfetti();
  }

  createConfetti() {
    const colors = ['#dc2626', '#ea580c', '#f59e0b', '#16a34a', '#3b82f6'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        document.body.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
          if (confetti.parentElement) {
            confetti.remove();
          }
        }, 5000);
      }, i * 50);
    }
  }

  setupActionButtons() {
    // Track order button
    const trackButton = document.querySelector('button[onclick="trackOrder()"]');
    if (trackButton) {
      trackButton.addEventListener('click', () => {
        window.location.href = `order-tracking.html?orderId=${this.order.orderId}`;
      });
    }

    // WhatsApp button
    const whatsappButton = document.querySelector('button[onclick="sendWhatsAppConfirmation()"]');
    if (whatsappButton) {
      whatsappButton.addEventListener('click', () => {
        this.sendWhatsAppConfirmation();
      });
    }
  }

  sendWhatsAppConfirmation() {
    const message = this.createWhatsAppConfirmationMessage();
    const whatsappUrl = `https://wa.me/${this.order.customer.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  }

  createWhatsAppConfirmationMessage() {
    let message = `✅ *ORDER CONFIRMED - MARRAKECH FOOD DELIVERY*\n\n`;
    message += `Dear ${this.order.customer.fullName},\n\n`;
    message += `Your order has been received and is being prepared!\n\n`;
    
    message += `📋 *Order Details:*\n`;
    message += `Order ID: ${this.order.orderId}\n`;
    message += `Time: ${new Date(this.order.timestamp).toLocaleString()}\n`;
    message += `Status: ${this.formatStatus(this.order.status)}\n\n`;

    message += `🛒 *Items Ordered:*\n`;
    this.order.items.forEach(item => {
      message += `• ${item.name} x${item.quantity}\n`;
    });

    message += `\n💰 *Total Amount:* ${MarrakechFood.formatCurrency(this.order.total)}\n`;
    message += `📍 *Delivery Address:* ${this.order.customer.address}\n\n`;

    message += `⏰ *Estimated Delivery:* 30 minutes\n\n`;
    message += `Thank you for choosing Marrakech Food Delivery! 🌟\n`;
    message += `We'll deliver your order hot and fresh! 🍽️`;

    return message;
  }
}

// Global functions for HTML onclick handlers
function trackOrder() {
  // This will be handled by the setupActionButtons method
}

function sendWhatsAppConfirmation() {
  // This will be handled by the setupActionButtons method
}

// Initialize success manager
document.addEventListener('DOMContentLoaded', () => {
  window.successManager = new SuccessManager();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SuccessManager;
}