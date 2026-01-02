// Shopping Cart Management for Marrakech Food Delivery

class CartManager {
  constructor() {
    this.cart = StorageManager.getCart();
    this.init();
  }

  init() {
    this.updateCartUI();
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Listen for storage changes from other tabs
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.CART) {
        this.cart = StorageManager.getCart();
        this.updateCartUI();
      }
    });
  }

  // Add item to cart
  addItem(itemId, quantity = 1) {
    const menuItems = StorageManager.getMenuItems();
    const item = menuItems.find(i => i.id === itemId);
    
    if (!item) {
      console.error('Item not found:', itemId);
      return false;
    }

    if (!item.available) {
      this.showNotification('Item is not available', 'error');
      return false;
    }

    const existingItem = this.cart.items.find(i => i.id === itemId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.items.push({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: quantity,
        image: item.image
      });
    }

    this.calculateSubtotal();
    this.saveCart();
    this.updateCartUI();
    this.showNotification(`${item.name} added to cart`, 'success');
    
    return true;
  }

  // Remove item from cart
  removeItem(itemId) {
    const itemIndex = this.cart.items.findIndex(i => i.id === itemId);
    
    if (itemIndex > -1) {
      const item = this.cart.items[itemIndex];
      this.cart.items.splice(itemIndex, 1);
      
      this.calculateSubtotal();
      this.saveCart();
      this.updateCartUI();
      this.showNotification(`${item.name} removed from cart`, 'info');
    }
  }

  // Update item quantity
  updateQuantity(itemId, quantity) {
    if (quantity <= 0) {
      this.removeItem(itemId);
      return;
    }

    const item = this.cart.items.find(i => i.id === itemId);
    
    if (item) {
      item.quantity = quantity;
      this.calculateSubtotal();
      this.saveCart();
      this.updateCartUI();
    }
  }

  // Calculate cart subtotal
  calculateSubtotal() {
    this.cart.subtotal = this.cart.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }

  // Save cart to storage
  saveCart() {
    StorageManager.setCart(this.cart);
  }

  // Clear cart
  clearCart() {
    this.cart = { items: [], subtotal: 0 };
    this.saveCart();
    this.updateCartUI();
    this.showNotification('Cart cleared', 'info');
  }

  // Get cart count
  getCartCount() {
    return this.cart.items.reduce((count, item) => count + item.quantity, 0);
  }

  // Update cart UI
  updateCartUI() {
    this.updateCartCount();
    this.updateCartItems();
    this.updateCartSubtotal();
  }

  // Update cart count badge
  updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    const count = this.getCartCount();
    
    cartCountElements.forEach(element => {
      element.textContent = count;
      element.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  // Update cart items display
  updateCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    
    if (!cartItemsContainer) return;

    if (this.cart.items.length === 0) {
      cartItemsContainer.innerHTML = `
        <div class="text-center py-8">
          <i class="fas fa-shopping-cart text-4xl text-gray-300 mb-4"></i>
          <p class="text-gray-500">Your cart is empty</p>
          <a href="menu.html" class="text-primary hover:underline mt-2 inline-block">
            Browse Menu
          </a>
        </div>
      `;
      return;
    }

    cartItemsContainer.innerHTML = this.cart.items.map(item => `
      <div class="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
        <img src="${item.image}" alt="${item.name}" 
             class="w-16 h-16 object-cover rounded-lg"
             onerror="this.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=64&h=64&fit=crop'">
        
        <div class="flex-1">
          <h4 class="font-semibold text-sm">${item.name}</h4>
          <p class="text-primary font-bold">${item.price.toFixed(2)} MAD</p>
        </div>
        
        <div class="flex items-center space-x-2">
          <button onclick="cartManager.updateQuantity('${item.id}', ${item.quantity - 1})"
                  class="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors">
            <i class="fas fa-minus text-xs"></i>
          </button>
          
          <span class="w-8 text-center font-semibold">${item.quantity}</span>
          
          <button onclick="cartManager.updateQuantity('${item.id}', ${item.quantity + 1})"
                  class="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors">
            <i class="fas fa-plus text-xs"></i>
          </button>
        </div>
        
        <button onclick="cartManager.removeItem('${item.id}')"
                class="w-8 h-8 bg-red-100 hover:bg-red-200 text-red-600 rounded-full flex items-center justify-center transition-colors">
          <i class="fas fa-trash text-xs"></i>
        </button>
      </div>
    `).join('');
  }

  // Update cart subtotal
  updateCartSubtotal() {
    const subtotalElements = document.querySelectorAll('#cart-subtotal');
    
    subtotalElements.forEach(element => {
      element.textContent = `${this.cart.subtotal.toFixed(2)} MAD`;
    });
  }

  // Show notification
  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300`;
    
    // Set color based on type
    const colors = {
      success: 'bg-green-500 text-white',
      error: 'bg-red-500 text-white',
      info: 'bg-blue-500 text-white',
      warning: 'bg-yellow-500 text-white'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    notification.innerHTML = `
      <div class="flex items-center">
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} mr-2"></i>
        <span>${message}</span>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
  }

  // Get cart for checkout
  getCartForCheckout() {
    return {
      items: [...this.cart.items],
      subtotal: this.cart.subtotal,
      deliveryFee: 15.00,
      total: this.cart.subtotal + 15.00
    };
  }

  // Validate cart for checkout
  validateCart() {
    if (this.cart.items.length === 0) {
      this.showNotification('Your cart is empty', 'error');
      return false;
    }

    const menuItems = StorageManager.getMenuItems();
    for (let cartItem of this.cart.items) {
      const menuItem = menuItems.find(i => i.id === cartItem.id);
      if (!menuItem || !menuItem.available) {
        this.showNotification(`${cartItem.name} is no longer available`, 'error');
        return false;
      }
    }

    return true;
  }
}

// Cart UI Functions
function openCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  
  if (sidebar && overlay) {
    sidebar.classList.add('cart-sidebar-open');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  
  if (sidebar && overlay) {
    sidebar.classList.remove('cart-sidebar-open');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function proceedToCheckout() {
  if (cartManager.validateCart()) {
    window.location.href = 'checkout.html';
  }
}

// Initialize cart manager
let cartManager;

document.addEventListener('DOMContentLoaded', () => {
  cartManager = new CartManager();
  
  // Add to cart buttons
  document.addEventListener('click', (e) => {
    if (e.target.closest('.add-to-cart-btn')) {
      const button = e.target.closest('.add-to-cart-btn');
      const itemId = button.dataset.itemId;
      cartManager.addItem(itemId);
    }
  });
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CartManager;
}