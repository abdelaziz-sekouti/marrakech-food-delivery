// Menu Page JavaScript for Marrakech Food Delivery

class MenuManager {
  constructor() {
    this.menuItems = [];
    this.currentCategory = 'all';
    this.init();
  }

  init() {
    this.showLoading();
    this.loadMenuItems();
    this.setupCategoryFilter();
    this.setupSearch();
    this.setupAnimations();
    this.updateMenuStats();
  }

  loadMenuItems() {
    this.menuItems = StorageManager.getMenuItems();
    this.displayMenuItems(this.menuItems);
  }

  showLoading() {
    const menuGrid = document.getElementById('menu-grid');
    const loadingState = document.getElementById('loading-state');
    
    if (menuGrid) menuGrid.innerHTML = '';
    if (loadingState) loadingState.classList.remove('hidden');
    
    // Simulate loading for better UX
    setTimeout(() => {
      if (loadingState) loadingState.classList.add('hidden');
    }, 500);
  }

  updateMenuStats() {
    const totalItemsElement = document.getElementById('total-items');
    const availableItemsElement = document.getElementById('available-items');
    
    if (totalItemsElement) {
      totalItemsElement.textContent = this.menuItems.length;
    }
    
    if (availableItemsElement) {
      const availableCount = this.menuItems.filter(item => item.available).length;
      availableItemsElement.textContent = availableCount;
    }
  }

  displayMenuItems(items) {
    const menuGrid = document.getElementById('menu-grid');
    const emptyState = document.getElementById('empty-state');

    if (!menuGrid) return;

    const availableItems = items.filter(item => item.available);

    if (availableItems.length === 0) {
      menuGrid.innerHTML = '';
      if (emptyState) {
        emptyState.classList.remove('hidden');
      }
      return;
    }

    if (emptyState) {
      emptyState.classList.add('hidden');
    }

    menuGrid.innerHTML = availableItems.map((item, index) => `
      <div class="menu-item bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 animate__animated animate__fadeInUp"
           style="animation-delay: ${index * 0.1}s">
        <div class="relative group">
          <div class="image-container h-48">
            <img src="${item.image}" 
                 alt="${item.name}" 
                 class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                 onerror="this.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'">
          </div>
          
          <!-- Badge Overlay -->
          <div class="absolute top-2 left-2 right-2 flex justify-between">
            ${item.category ? `
              <span class="bg-moroccan-red text-white px-2 py-1 rounded-full text-xs font-semibold">
                ${this.formatCategory(item.category)}
              </span>
            ` : ''}
            
            <!-- Wishlist Button -->
            <button onclick="toggleWishlist('${item.id}')" 
                    class="bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-all">
              <i class="far fa-heart"></i>
            </button>
          </div>
          
          <!-- Quick Add Overlay -->
          <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button onclick="quickView('${item.id}')" 
                    class="bg-white text-moroccan-red hover:bg-gray-100 px-4 py-2 rounded-lg font-semibold mr-2 transition-all">
              <i class="fas fa-eye mr-1"></i>
              Quick View
            </button>
            <button onclick="cartManager.addItem('${item.id}')" 
                    class="bg-moroccan-red text-white hover:bg-red-700 px-4 py-2 rounded-lg font-semibold transition-all">
              <i class="fas fa-cart-plus mr-1"></i>
              Add to Cart
            </button>
          </div>
        </div>
        
        <div class="p-4">
          <div class="flex items-start justify-between mb-2">
            <h3 class="font-bold text-lg flex-1">${item.name}</h3>
            <span class="text-primary font-bold text-lg ml-2">${MarrakechFood.formatCurrency(item.price)}</span>
          </div>
          
          <p class="text-gray-600 text-sm mb-3 line-clamp-2">${item.description}</p>
          
          <!-- Rating and Add Button -->
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <div class="text-yellow-500 text-sm mr-1">
                ${this.generateStars(4.5)}
              </div>
              <span class="text-xs text-gray-500">(4.5)</span>
            </div>
            
            <button class="add-to-cart-btn bg-primary hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors flex items-center text-sm"
                    data-item-id="${item.id}">
              <i class="fas fa-plus mr-1"></i>
              Add
            </button>
          </div>
          
          <!-- Dietary Info -->
          <div class="flex gap-2 mt-3">
            ${item.category === 'drinks' ? '<span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Vegan</span>' : ''}
            ${item.name.toLowerCase().includes('chicken') ? '<span class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Halal</span>' : ''}
            ${item.name.toLowerCase().includes('vegetarian') || item.name.toLowerCase().includes('salad') ? '<span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Vegetarian</span>' : ''}
          </div>
        </div>
      </div>
    `).join('');

    // Re-add event listeners for new buttons
    this.setupAddToCartButtons();
  }

  setupCategoryFilter() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
      button.addEventListener('click', () => {
        const category = button.dataset.category || button.textContent.trim().toLowerCase();
        this.filterMenu(category);
        
        // Update active state
        categoryButtons.forEach(btn => btn.classList.remove('active', 'bg-primary', 'text-white'));
        button.classList.add('active', 'bg-primary', 'text-white');
      });
    });
  }

  filterMenu(category) {
    this.currentCategory = category;
    
    let filteredItems = this.menuItems;
    
    if (category !== 'all') {
      filteredItems = this.menuItems.filter(item => 
        item.category === category && item.available
      );
    }

    this.displayMenuItems(filteredItems);
    this.updateURL(category);
  }

  setupSearch() {
    const searchInput = document.getElementById('search-input');
    
    if (searchInput) {
      searchInput.addEventListener('input', MarrakechFood.debounce((e) => {
        this.searchItems(e.target.value);
      }, 300));
    }
  }

  searchItems(query) {
    if (!query.trim()) {
      this.filterMenu(this.currentCategory);
      return;
    }

    const searchQuery = query.toLowerCase();
    const filteredItems = this.menuItems.filter(item => 
      item.available && (
        item.name.toLowerCase().includes(searchQuery) ||
        item.description.toLowerCase().includes(searchQuery) ||
        item.category.toLowerCase().includes(searchQuery)
      )
    );

    this.displayMenuItems(filteredItems);
  }

  setupAddToCartButtons() {
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const itemId = button.dataset.itemId;
        
        if (cartManager) {
          cartManager.addItem(itemId);
          
          // Add animation to button
          button.classList.add('animate__animated', 'animate__pulse');
          setTimeout(() => {
            button.classList.remove('animate__animated', 'animate__pulse');
          }, 1000);
        }
      });
    });
  }

  setupAnimations() {
    // Animate menu items on scroll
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

    // Observe menu items
    setTimeout(() => {
      document.querySelectorAll('.menu-item').forEach(item => {
        observer.observe(item);
      });
    }, 100);
  }

  formatCategory(category) {
    const categoryMap = {
      'breakfast': 'Breakfast',
      'lunch': 'Lunch',
      'dinner': 'Dinner',
      'drinks': 'Drinks'
    };
    
    return categoryMap[category] || category.charAt(0).toUpperCase() + category.slice(1);
  }

  updateURL(category) {
    if (category !== 'all') {
      MarrakechFood.setUrlParameter('category', category);
    } else {
      const url = new URL(window.location);
      url.searchParams.delete('category');
      window.history.replaceState({}, '', url);
    }
  }

  // Sort menu items
  sortMenuItems(sortBy) {
    let sortedItems = [...this.menuItems];

    switch (sortBy) {
      case 'name-asc':
        sortedItems.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        sortedItems.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'price-asc':
        sortedItems.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sortedItems.sort((a, b) => b.price - a.price);
        break;
      case 'category':
        sortedItems.sort((a, b) => a.category.localeCompare(b.category));
        break;
      default:
        sortedItems = this.menuItems;
    }

    this.displayMenuItems(sortedItems);
  }

  // Get menu statistics
  getMenuStats() {
    const stats = {
      total: this.menuItems.length,
      available: this.menuItems.filter(item => item.available).length,
      categories: {}
    };

    this.menuItems.forEach(item => {
      if (item.category) {
        stats.categories[item.category] = (stats.categories[item.category] || 0) + 1;
      }
    });

    return stats;
  }
}

// Generate star rating
  generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(rating);
    
    let stars = '';
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars += '<i class="fas fa-star"></i>';
    }
    
    // Half star
    if (hasHalfStar) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
      stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
  }

  // Quick view functionality
  quickView(itemId) {
    const item = this.menuItems.find(i => i.id === itemId);
    if (!item) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4';
    modal.innerHTML = `
      <div class="bg-white rounded-lg max-w-2xl w-full max-h-screen overflow-y-auto animate__animated animate__zoomIn">
        <div class="relative">
          <img src="${item.image}" alt="${item.name}" 
               class="w-full h-64 object-cover rounded-t-lg"
               onerror="this.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop'">
          
          <button onclick="this.closest('.fixed').remove()" 
                  class="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 w-10 h-10 rounded-full flex items-center justify-center">
            <i class="fas fa-times"></i>
          </button>
        </div>
        
        <div class="p-6">
          <h2 class="text-2xl font-bold mb-2">${item.name}</h2>
          <div class="flex items-center mb-4">
            <div class="text-yellow-500 mr-2">
              ${this.generateStars(4.5)}
            </div>
            <span class="text-gray-600">(4.5 reviews)</span>
          </div>
          
          <p class="text-gray-600 mb-6">${item.description}</p>
          
          <div class="flex items-center justify-between mb-6">
            <span class="text-3xl font-bold text-primary">${MarrakechFood.formatCurrency(item.price)}</span>
            <div class="flex gap-2">
              <button onclick="cartManager.addItem('${item.id}'); this.closest('.fixed').remove();" 
                      class="bg-primary hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                <i class="fas fa-cart-plus mr-2"></i>
                Add to Cart
              </button>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span class="font-semibold">Category:</span> ${this.formatCategory(item.category)}
            </div>
            <div>
              <span class="font-semibold">Prep Time:</span> 15-20 min
            </div>
            <div>
              <span class="font-semibold">Calories:</span> ${Math.floor(Math.random() * 300 + 200)} kcal
            </div>
            <div>
              <span class="font-semibold">Spice Level:</span> ${Math.random() > 0.5 ? 'Medium' : 'Mild'}
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close on backdrop click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  }

  // Toggle wishlist
  toggleWishlist(itemId) {
    const button = event.currentTarget;
    const icon = button.querySelector('i');
    
    if (icon.classList.contains('far')) {
      icon.classList.remove('far');
      icon.classList.add('fas');
      button.classList.add('text-red-500');
      MarrakechFood.showNotification('Added to wishlist', 'success');
    } else {
      icon.classList.remove('fas');
      icon.classList.add('far');
      button.classList.remove('text-red-500');
      MarrakechFood.showNotification('Removed from wishlist', 'info');
    }
  }

  // Global filter function for HTML onclick handlers
  function filterMenu(category) {
    if (window.menuManager) {
      window.menuManager.filterMenu(category);
    }
  }

  // Quick add to cart
  function quickAddToCart(itemId) {
    if (cartManager) {
      cartManager.addItem(itemId);
    }
  }

// Initialize menu manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.menuManager = new MenuManager();
  
  // Check URL parameters for category filter
  const urlCategory = MarrakechFood.getUrlParameter('category');
  if (urlCategory) {
    filterMenu(urlCategory);
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(button => {
      button.classList.remove('active', 'bg-primary', 'text-white');
      if (button.textContent.trim().toLowerCase() === urlCategory.toLowerCase()) {
        button.classList.add('active', 'bg-primary', 'text-white');
      }
    });
  }
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MenuManager;
}