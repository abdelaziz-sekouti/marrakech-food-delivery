// Order Tracking Page JavaScript for Marrakech Food Delivery

class TrackingManager {
  constructor() {
    this.currentOrder = null;
    this.allOrders = [];
    this.init();
  }

  init() {
    this.loadOrders();
    this.setupSearch();
    this.displayRecentOrders();
    this.checkUrlParameters();
  }

  loadOrders() {
    this.allOrders = StorageManager.getOrders();
    
    // Try to get current order from storage
    this.currentOrder = StorageManager.getCurrentOrder();
    
    if (this.currentOrder) {
      this.displayCurrentOrder();
    }
  }

  setupSearch() {
    const searchInput = document.getElementById('order-search');
    const searchButton = document.querySelector('button[onclick="searchOrder()"]');

    if (searchInput) {
      // Search on Enter key
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.searchOrder();
        }
      });

      // Real-time search with debounce
      searchInput.addEventListener('input', MarrakechFood.debounce(() => {
        this.searchOrder();
      }, 500));
    }

    if (searchButton) {
      searchButton.addEventListener('click', () => {
        this.searchOrder();
      });
    }
  }

  searchOrder() {
    const searchInput = document.getElementById('order-search');
    if (!searchInput) return;

    const query = searchInput.value.trim();
    
    if (!query) {
      MarrakechFood.showNotification('Please enter order ID or phone number', 'warning');
      return;
    }

    // Search by order ID or phone number
    const foundOrder = this.allOrders.find(order => {
      const orderIdMatch = order.orderId.toLowerCase().includes(query.toLowerCase());
      const phoneMatch = order.customer.whatsapp.includes(query) || 
                        order.customer.whatsapp.replace('+212', '').includes(query);
      return orderIdMatch || phoneMatch;
    });

    if (foundOrder) {
      this.displayOrderDetails(foundOrder);
      this.currentOrder = foundOrder;
      
      // Show current order section
      const currentOrderSection = document.getElementById('current-order');
      if (currentOrderSection) {
        currentOrderSection.classList.remove('hidden');
      }
      
      // Scroll to order details
      setTimeout(() => {
        currentOrderSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      
    } else {
      MarrakechFood.showNotification('No order found. Please check your order ID or phone number.', 'error');
    }
  }

  displayCurrentOrder() {
    if (!this.currentOrder) return;

    const currentOrderSection = document.getElementById('current-order');
    if (currentOrderSection) {
      currentOrderSection.classList.remove('hidden');
      this.displayOrderDetails(this.currentOrder);
    }
  }

  displayOrderDetails(order) {
    const orderDetailsContainer = document.getElementById('order-details');
    
    if (!orderDetailsContainer) return;

    orderDetailsContainer.innerHTML = `
      <div class="space-y-6">
        <!-- Order Header -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b">
          <div>
            <h3 class="text-2xl font-bold text-gray-900">${order.orderId}</h3>
            <p class="text-gray-600">Placed on ${new Date(order.timestamp).toLocaleDateString()} at ${new Date(order.timestamp).toLocaleTimeString()}</p>
          </div>
          <div class="mt-4 sm:mt-0">
            <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${this.getStatusColor(order.status)}">
              ${this.getStatusIcon(order.status)}
              <span class="ml-2">${this.formatStatus(order.status)}</span>
            </span>
          </div>
        </div>

        <!-- Progress Tracker -->
        <div class="bg-gray-50 rounded-lg p-6">
          <h4 class="font-semibold mb-4">Order Progress</h4>
          
          <div class="relative">
            <!-- Progress Bar -->
            <div class="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div class="bg-primary h-2 rounded-full transition-all duration-500" 
                   style="width: ${this.getStatusProgress(order.status)}%"></div>
            </div>
            
            <!-- Status Steps -->
            <div class="grid grid-cols-4 gap-2 text-xs">
              ${this.createStatusSteps(order.status)}
            </div>
          </div>
          
          <div class="mt-4 text-center">
            <p class="text-sm text-gray-600">${this.getStatusMessage(order.status)}</p>
            <p class="text-xs text-gray-500 mt-1">Estimated delivery: ${this.getEstimatedDelivery(order)}</p>
          </div>
        </div>

        <!-- Customer Information -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 class="font-semibold mb-3">Customer Information</h4>
            <div class="space-y-2 text-sm">
              <p><strong>Name:</strong> ${order.customer.fullName}</p>
              <p><strong>Phone:</strong> ${order.customer.whatsapp}</p>
              <p><strong>Address:</strong> ${order.customer.address}</p>
              ${order.customer.notes ? `<p><strong>Notes:</strong> ${order.customer.notes}</p>` : ''}
            </div>
          </div>
          
          <div>
            <h4 class="font-semibold mb-3">Order Summary</h4>
            <div class="space-y-2">
              ${order.items.map(item => `
                <div class="flex justify-between text-sm">
                  <span>${item.name} x${item.quantity}</span>
                  <span class="font-medium">${MarrakechFood.formatCurrency(item.price * item.quantity)}</span>
                </div>
              `).join('')}
              
              <div class="pt-2 mt-2 border-t">
                <div class="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${MarrakechFood.formatCurrency(order.subtotal)}</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span>Delivery:</span>
                  <span>${MarrakechFood.formatCurrency(order.deliveryFee || 15)}</span>
                </div>
                <div class="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>${MarrakechFood.formatCurrency(order.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t">
          <button onclick="trackingManager.sendWhatsAppUpdate('${order.orderId}')" 
                  class="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            <i class="fab fa-whatsapp mr-2"></i>
            Send WhatsApp Update
          </button>
          
          <button onclick="trackingManager.printOrder('${order.orderId}')" 
                  class="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            <i class="fas fa-print mr-2"></i>
            Print Order
          </button>
        </div>
      </div>
    `;
  }

  createStatusSteps(currentStatus) {
    const steps = [
      { id: 'pending', name: 'Order Received', icon: 'fa-check' },
      { id: 'preparing', name: 'Preparing', icon: 'fa-fire' },
      { id: 'ready', name: 'Ready', icon: 'fa-box' },
      { id: 'delivered', name: 'Delivered', icon: 'fa-truck' }
    ];

    const currentStepIndex = steps.findIndex(step => step.id === currentStatus);

    return steps.map((step, index) => {
      const isActive = index <= currentStepIndex;
      const colorClass = isActive ? 'bg-primary text-white' : 'bg-gray-300 text-gray-600';
      
      return `
        <div class="text-center">
          <div class="w-8 h-8 ${colorClass} rounded-full flex items-center justify-center mx-auto mb-1 transition-colors">
            <i class="fas ${step.icon} text-xs"></i>
          </div>
          <span class="${isActive ? 'text-gray-900 font-medium' : 'text-gray-500'}">${step.name}</span>
        </div>
      `;
    }).join('');
  }

  displayRecentOrders() {
    const recentOrdersContainer = document.getElementById('recent-orders');
    const noOrdersElement = document.getElementById('no-orders');

    if (!recentOrdersContainer) return;

    // Sort orders by timestamp (most recent first)
    const sortedOrders = [...this.allOrders].sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    );

    // Show only last 10 orders
    const recentOrders = sortedOrders.slice(0, 10);

    if (recentOrders.length === 0) {
      if (noOrdersElement) {
        noOrdersElement.classList.remove('hidden');
      }
      recentOrdersContainer.innerHTML = '';
      return;
    }

    if (noOrdersElement) {
      noOrdersElement.classList.add('hidden');
    }

    recentOrdersContainer.innerHTML = recentOrders.map(order => `
      <div class="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer"
           onclick="trackingManager.selectOrder('${order.orderId}')">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div class="flex-1">
            <div class="flex items-center mb-2">
              <h4 class="font-semibold">${order.orderId}</h4>
              <span class="ml-3 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${this.getStatusColor(order.status)}">
                ${this.formatStatus(order.status)}
              </span>
            </div>
            <p class="text-sm text-gray-600">${order.customer.fullName} • ${new Date(order.timestamp).toLocaleDateString()}</p>
            <p class="text-sm font-medium text-primary">${MarrakechFood.formatCurrency(order.total)}</p>
          </div>
          <div class="mt-3 sm:mt-0 sm:ml-4">
            <button class="bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
              Track
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  selectOrder(orderId) {
    const order = this.allOrders.find(o => o.orderId === orderId);
    if (order) {
      this.currentOrder = order;
      this.displayCurrentOrder();
      
      // Update search input
      const searchInput = document.getElementById('order-search');
      if (searchInput) {
        searchInput.value = orderId;
      }
    }
  }

  checkUrlParameters() {
    const urlOrderId = MarrakechFood.getUrlParameter('orderId');
    if (urlOrderId) {
      const order = this.allOrders.find(o => o.orderId === urlOrderId);
      if (order) {
        this.currentOrder = order;
        this.displayCurrentOrder();
        
        // Update search input
        const searchInput = document.getElementById('order-search');
        if (searchInput) {
          searchInput.value = urlOrderId;
        }
      }
    }
  }

  // Status helper methods
  getStatusColor(status) {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      preparing: 'bg-blue-100 text-blue-800',
      ready: 'bg-green-100 text-green-800',
      delivered: 'bg-green-100 text-green-800'
    };
    return colors[status] || colors.pending;
  }

  getStatusIcon(status) {
    const icons = {
      pending: '<i class="fas fa-clock"></i>',
      preparing: '<i class="fas fa-fire"></i>',
      ready: '<i class="fas fa-box"></i>',
      delivered: '<i class="fas fa-check-circle"></i>'
    };
    return icons[status] || icons.pending;
  }

  getStatusProgress(status) {
    const progress = {
      pending: 25,
      preparing: 50,
      ready: 75,
      delivered: 100
    };
    return progress[status] || 0;
  }

  getStatusMessage(status) {
    const messages = {
      pending: 'We\'ve received your order and it\'s being confirmed',
      preparing: 'Our chefs are preparing your delicious meal',
      ready: 'Your order is ready and waiting for delivery',
      delivered: 'Your order has been successfully delivered'
    };
    return messages[status] || 'Order status unknown';
  }

  getEstimatedDelivery(order) {
    if (order.status === 'delivered') {
      return 'Delivered';
    }

    const orderTime = new Date(order.timestamp);
    const estimatedTime = new Date(orderTime.getTime() + 30 * 60000); // 30 minutes
    
    if (order.status === 'ready') {
      return '10-15 minutes';
    } else if (order.status === 'preparing') {
      return '20-25 minutes';
    }
    
    return estimatedTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  formatStatus(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  // Action methods
  sendWhatsAppUpdate(orderId) {
    const order = this.allOrders.find(o => o.orderId === orderId);
    if (!order) return;

    const message = this.createWhatsAppUpdateMessage(order);
    const whatsappUrl = `https://wa.me/${order.customer.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  }

  createWhatsAppUpdateMessage(order) {
    let message = `📍 *ORDER UPDATE - MARRAKECH FOOD DELIVERY*\n\n`;
    message += `Hello ${order.customer.fullName},\n\n`;
    message += `Here's your latest order update:\n\n`;
    
    message += `📋 *Order Details:*\n`;
    message += `Order ID: ${order.orderId}\n`;
    message += `Status: ${this.formatStatus(order.status)}\n`;
    message += `Time: ${new Date().toLocaleString()}\n\n`;

    message += `${this.getStatusMessage(order.status)}\n\n`;
    message += `⏰ *Estimated Delivery:* ${this.getEstimatedDelivery(order)}\n\n`;
    
    message += `Thank you for your patience! 🌟\n`;
    message += `Marrakech Food Delivery`;

    return message;
  }

  printOrder(orderId) {
    const order = this.allOrders.find(o => o.orderId === orderId);
    if (!order) return;

    const printContent = this.createPrintContent(order);
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Order ${order.orderId}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .order-details { margin-bottom: 20px; }
            .items { margin-bottom: 20px; }
            .total { font-weight: bold; font-size: 18px; }
            .footer { margin-top: 30px; text-align: center; color: #666; }
          </style>
        </head>
        <body>
          ${printContent}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
  }

  createPrintContent(order) {
    return `
      <div class="header">
        <h1>Marrakech Food Delivery</h1>
        <h2>Order Receipt</h2>
      </div>
      
      <div class="order-details">
        <p><strong>Order ID:</strong> ${order.orderId}</p>
        <p><strong>Date:</strong> ${new Date(order.timestamp).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${new Date(order.timestamp).toLocaleTimeString()}</p>
        <p><strong>Status:</strong> ${this.formatStatus(order.status)}</p>
      </div>
      
      <div class="customer-details">
        <h3>Customer Information</h3>
        <p><strong>Name:</strong> ${order.customer.fullName}</p>
        <p><strong>Phone:</strong> ${order.customer.whatsapp}</p>
        <p><strong>Address:</strong> ${order.customer.address}</p>
      </div>
      
      <div class="items">
        <h3>Order Items</h3>
        ${order.items.map(item => `
          <p>${item.name} x${item.quantity} - ${MarrakechFood.formatCurrency(item.price * item.quantity)}</p>
        `).join('')}
      </div>
      
      <div class="total">
        <p><strong>Subtotal:</strong> ${MarrakechFood.formatCurrency(order.subtotal)}</p>
        <p><strong>Delivery:</strong> ${MarrakechFood.formatCurrency(order.deliveryFee || 15)}</p>
        <p><strong>Total:</strong> ${MarrakechFood.formatCurrency(order.total)}</p>
      </div>
      
      <div class="footer">
        <p>Thank you for choosing Marrakech Food Delivery!</p>
      </div>
    `;
  }
}

// Global functions for HTML onclick handlers
function searchOrder() {
  if (window.trackingManager) {
    window.trackingManager.searchOrder();
  }
}

// Initialize tracking manager
document.addEventListener('DOMContentLoaded', () => {
  window.trackingManager = new TrackingManager();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TrackingManager;
}