// Main JavaScript for Marrakech Food Delivery

// Global variables
let isMenuOpen = false;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  setupSmoothScrolling();
  setupMobileMenu();
  setupAnimations();
  loadPopularItems();
  setupImageErrorHandling();
}

// Smooth scrolling
function setupSmoothScrolling() {
  // Add smooth scrolling to all internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Mobile menu toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  isMenuOpen = !isMenuOpen;
  
  if (mobileMenu) {
    if (isMenuOpen) {
      mobileMenu.classList.remove('hidden');
      mobileMenu.classList.add('mobile-menu-open');
    } else {
      mobileMenu.classList.add('mobile-menu-closed');
      setTimeout(() => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-menu-closed');
      }, 300);
    }
  }
}

// Setup mobile menu
function setupMobileMenu() {
  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuToggle = e.target.closest('[onclick="toggleMobileMenu()"]');
    
    if (isMenuOpen && !mobileMenu.contains(e.target) && !menuToggle) {
      toggleMobileMenu();
    }
  });
  
  // Close mobile menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      toggleMobileMenu();
    }
  });
}

// Setup animations on scroll
function setupAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements for animation
  document.querySelectorAll('.menu-item, .feature-card, .animate-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

// Load popular items on homepage
function loadPopularItems() {
  const popularItemsContainer = document.getElementById('popular-items');
  
  if (!popularItemsContainer) return;

  const menuItems = StorageManager.getMenuItems();
  // Select a mix of popular items from different categories
  const popularItems = menuItems
    .filter(item => item.available)
    .sort(() => Math.random() - 0.5) // Shuffle for variety
    .slice(0, 8); // Show 8 items as popular

  if (popularItems.length === 0) {
    popularItemsContainer.innerHTML = `
      <div class="col-span-full text-center py-8">
        <i class="fas fa-utensils text-6xl text-gray-300 mb-4"></i>
        <p class="text-gray-500">No items available</p>
      </div>
    `;
    return;
  }

  popularItemsContainer.innerHTML = popularItems.map((item, index) => `
    <div class="menu-item bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate__animated animate__fadeInUp"
         style="animation-delay: ${index * 0.1}s">
      <div class="relative">
        <div class="image-container h-48">
          <img src="${item.image}" 
               alt="${item.name}" 
               class="w-full h-full object-cover"
               onerror="this.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'">
        </div>
        
        ${item.category ? `
          <span class="absolute top-2 right-2 bg-moroccan-red text-white px-2 py-1 rounded-full text-xs font-semibold">
            ${formatCategory(item.category)}
          </span>
        ` : ''}
        
        <!-- Quick Add Button -->
        <button onclick="quickAddToCart('${item.id}')" 
                class="absolute bottom-2 right-2 bg-white/90 hover:bg-white text-primary w-10 h-10 rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110">
          <i class="fas fa-plus"></i>
        </button>
      </div>
      
      <div class="p-4">
        <h3 class="font-bold text-lg mb-2">${item.name}</h3>
        <p class="text-gray-600 text-sm mb-3 line-clamp-2">${item.description}</p>
        
        <div class="flex items-center justify-between">
          <div>
            <span class="text-primary font-bold text-lg">${MarrakechFood.formatCurrency(item.price)}</span>
            <div class="text-xs text-gray-500">${item.category ? formatCategory(item.category) : ''}</div>
          </div>
          
          <button onclick="window.location.href='menu.html?category=${item.category || 'all'}'" 
                  class="text-moroccan-orange hover:text-moroccan-red font-medium text-sm transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Quick add to cart function for homepage
function quickAddToCart(itemId) {
  if (cartManager) {
    cartManager.addItem(itemId);
    
    // Show cart briefly
    openCart();
    setTimeout(() => {
      closeCart();
    }, 2000);
  }
}

// Format category name
function formatCategory(category) {
  const categoryMap = {
    'breakfast': 'Breakfast',
    'lunch': 'Lunch',
    'dinner': 'Dinner',
    'drinks': 'Drinks'
  };
  return categoryMap[category] || category.charAt(0).toUpperCase() + category.slice(1);
}

// Create menu item card HTML
function createMenuItemCard(item) {
  return `
    <div class="menu-item bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
      <div class="image-container h-48">
        <img src="${item.image}" 
             alt="${item.name}" 
             class="w-full h-full object-cover"
             onerror="this.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'">
      </div>
      
      <div class="p-4">
        <h3 class="font-bold text-lg mb-2">${item.name}</h3>
        <p class="text-gray-600 text-sm mb-3 line-clamp-2">${item.description}</p>
        
        <div class="flex items-center justify-between">
          <span class="text-primary font-bold text-lg">${item.price.toFixed(2)} MAD</span>
          
          <button class="add-to-cart-btn bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center"
                  data-item-id="${item.id}">
            <i class="fas fa-plus mr-2"></i>
            Add
          </button>
        </div>
      </div>
    </div>
  `;
}

// Image error handling
function setupImageErrorHandling() {
  document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
      e.target.src = 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop';
    }
  }, true);
}

// Loading states
function showLoading(element) {
  if (element) {
    element.innerHTML = '<div class="spinner mx-auto"></div>';
  }
}

function hideLoading(element, content) {
  if (element) {
    element.innerHTML = content;
  }
}

// Notification system
function showNotification(message, type = 'info', duration = 3000) {
  const notification = document.createElement('div');
  notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 max-w-sm`;
  
  const colors = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    info: 'bg-blue-500 text-white',
    warning: 'bg-yellow-500 text-white'
  };
  
  notification.className += ` ${colors[type] || colors.info}`;
  
  const icons = {
    success: 'check-circle',
    error: 'exclamation-circle',
    info: 'info-circle',
    warning: 'exclamation-triangle'
  };
  
  notification.innerHTML = `
    <div class="flex items-center">
      <i class="fas fa-${icons[type] || icons.info} mr-3 text-xl"></i>
      <div class="flex-1">
        <p class="font-medium">${message}</p>
      </div>
      <button onclick="this.parentElement.parentElement.remove()" class="ml-3">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  // Auto remove
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (notification.parentElement) {
          notification.remove();
        }
      }, 300);
    }
  }, duration);
}

// Format currency
function formatCurrency(amount) {
  return `${amount.toFixed(2)} MAD`;
}

// Format phone number
function formatPhoneNumber(phone) {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Check if it's a Moroccan number
  if (cleaned.startsWith('212') && cleaned.length === 12) {
    return `+${cleaned}`;
  }
  
  // Assume Moroccan number if no country code
  if (cleaned.length === 9 || cleaned.length === 10) {
    return `+212${cleaned}`;
  }
  
  return phone;
}

// Validate email
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Validate phone number
function validatePhone(phone) {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 9 && cleaned.length <= 12;
}

// Debounce function
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Copy to clipboard
function copyToClipboard(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showNotification('Copied to clipboard', 'success');
    }).catch(() => {
      fallbackCopyToClipboard(text);
    });
  } else {
    fallbackCopyToClipboard(text);
  }
}

function fallbackCopyToClipboard(text) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    document.execCommand('copy');
    showNotification('Copied to clipboard', 'success');
  } catch (err) {
    showNotification('Failed to copy', 'error');
  }
  
  document.body.removeChild(textArea);
}

// Print function
function printElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>Print</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .no-print { display: none; }
          </style>
        </head>
        <body>
          ${element.innerHTML}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  }
}

// Check if device is mobile
function isMobile() {
  return window.innerWidth <= 768;
}

// Get URL parameters
function getUrlParameter(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// Set URL parameter
function setUrlParameter(name, value) {
  const url = new URL(window.location);
  url.searchParams.set(name, value);
  window.history.replaceState({}, '', url);
}
// load items from storage manager on menu page
document.addEventListener('DOMContentLoaded', () => {
  if (window.location.pathname.endsWith('menu.html')) {
    const menuItems = StorageManager.getMenuItems();
    const menuContainer = document.getElementById('menu-container');
    if (menuContainer) {
      menuContainer.innerHTML = menuItems.map(item => createMenuItemCard(item)).join('');
    }
  }
});

// Export functions for use in other scripts
window.MarrakechFood = {
  showNotification,
  formatCurrency,
  formatPhoneNumber,
  validateEmail,
  validatePhone,
  debounce,
  copyToClipboard,
  printElement,
  isMobile,
  getUrlParameter,
  setUrlParameter,
  toggleMobileMenu,
  openCart,
  closeCart
};