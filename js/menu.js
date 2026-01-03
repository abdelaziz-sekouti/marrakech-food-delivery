// Menu Page JavaScript for Marrakech Food Delivery

class MenuManager {
  constructor() {
    this.menuItems = [];
    this.currentCategory = 'all';
    this.currentView = 'grid';
    this.activeFilters = {
      search: '',
      price: 'all',
      dietary: 'all',
      sort: 'name-asc'
    };
    this.wishlist = StorageManager.getWishlist() || [];
    this.init();
  }

  init() {
    console.log('Initializing MenuManager...');
    this.showLoading();
    this.loadMenuItems();
    this.setupCategoryFilter();
    this.setupSearch();
    this.setupAnimations();
    this.updateMenuStats();
  }

  loadMenuItems() {
    console.log('Loading menu items from storage...');
    this.menuItems = StorageManager.getMenuItems();
    console.log('Loaded menu items:', this.menuItems.length);
    console.log('First few items:', this.menuItems.slice(0, 3));
    
    // Ensure we have menu items
    if (this.menuItems.length === 0) {
      console.warn('No menu items found in storage, using defaults');
      this.menuItems = StorageManager.getMenuItems(); // This should trigger initialization
    }
    
    console.log('Calling displayMenuItems with all items');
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
    const menuContainer = document.getElementById('menu-container');
    const emptyState = document.getElementById('empty-state');
    const resultsCount = document.getElementById('results-count');

    console.log('Displaying menu items:', items.length, 'Available items:', items.filter(item => item.available).length);

    if (!menuContainer) {
      console.error('Menu container not found!');
      return;
    }

    const availableItems = items.filter(item => item.available);
    console.log('Available items after filtering:', availableItems.length);

    // Update results count
    if (resultsCount) {
      resultsCount.textContent = availableItems.length;
    }

    if (availableItems.length === 0) {
      menuContainer.innerHTML = '';
      if (emptyState) {
        emptyState.classList.remove('hidden');
      }
      console.log('No available items, showing empty state');
      return;
    }

    if (emptyState) {
      emptyState.classList.add('hidden');
    }

    // Apply grid or list view
    const viewClass = this.currentView === 'list' ? 'space-y-4' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
    menuContainer.className = viewClass;

    menuContainer.innerHTML = availableItems.map((item, index) => {
      const isInWishlist = this.wishlist.includes(item.id);
      return this.currentView === 'list' ? this.createListItem(item, index, isInWishlist) : this.createGridItem(item, index, isInWishlist);
    }).join('');

    console.log('Menu container populated with', availableItems.length, 'items');

    // Re-add event listeners for new buttons
    this.setupAddToCartButtons();
    this.updateWishlistButtons();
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
    this.activeFilters.search = query;
    this.applyAllFilters();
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
    this.activeFilters.sort = sortBy;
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
      case 'rating':
        sortedItems.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));
        break;
      case 'popular':
        sortedItems.sort((a, b) => (b.popularity || Math.random()) - (a.popularity || Math.random()));
        break;
      default:
        sortedItems = this.menuItems;
    }

    this.applyAllFilters();
  }

  // Filter by price range
  filterByPrice(priceRange) {
    this.activeFilters.price = priceRange;
    this.applyAllFilters();
  }

  // Filter by dietary preferences
  filterByDietary(dietary) {
    this.activeFilters.dietary = dietary;
    this.applyAllFilters();
  }

  // Set view mode
  setView(view) {
    this.currentView = view;
    
    // Update view buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.classList.remove('bg-white', 'text-primary');
      btn.classList.add('text-gray-600');
    });
    
    event.target.closest('button').classList.add('bg-white', 'text-primary');
    event.target.closest('button').classList.remove('text-gray-600');
    
    this.applyAllFilters();
  }

  // Apply all active filters
  applyAllFilters() {
    let filteredItems = this.menuItems;

    // Apply category filter
    if (this.currentCategory !== 'all') {
      filteredItems = filteredItems.filter(item => item.category === this.currentCategory);
    }

    // Apply search filter
    if (this.activeFilters.search) {
      const searchQuery = this.activeFilters.search.toLowerCase();
      filteredItems = filteredItems.filter(item => 
        item.name.toLowerCase().includes(searchQuery) ||
        item.description.toLowerCase().includes(searchQuery) ||
        item.category.toLowerCase().includes(searchQuery)
      );
    }

    // Apply price filter
    if (this.activeFilters.price !== 'all') {
      filteredItems = filteredItems.filter(item => {
        switch (this.activeFilters.price) {
          case '0-50': return item.price < 50;
          case '50-100': return item.price >= 50 && item.price <= 100;
          case '100+': return item.price > 100;
          default: return true;
        }
      });
    }

    // Apply dietary filter
    if (this.activeFilters.dietary !== 'all') {
      filteredItems = filteredItems.filter(item => {
        switch (this.activeFilters.dietary) {
          case 'vegetarian': return item.name.toLowerCase().includes('vegetarian') || item.name.toLowerCase().includes('salad');
          case 'vegan': return item.category === 'drinks' || item.name.toLowerCase().includes('vegan');
          case 'halal': return item.name.toLowerCase().includes('chicken') || item.name.toLowerCase().includes('beef') || item.name.toLowerCase().includes('lamb');
          default: return true;
        }
      });
    }

    // Apply sort
    this.sortMenuItems(this.activeFilters.sort);
    
    // Display filtered and sorted items
    const sortedFilteredItems = this.getSortedItems(filteredItems, this.activeFilters.sort);
    this.displayMenuItems(sortedFilteredItems);
    
    // Update active filters display
    this.updateActiveFiltersDisplay();
  }

  // Get sorted items based on criteria
  getSortedItems(items, sortBy) {
    const sorted = [...items];
    switch (sortBy) {
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return sorted.sort((a, b) => b.name.localeCompare(a.name));
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));
      case 'popular':
        return sorted.sort((a, b) => (b.popularity || Math.random()) - (a.popularity || Math.random()));
      default:
        return sorted;
    }
  }

  // Update active filters display
  updateActiveFiltersDisplay() {
    const activeFiltersElement = document.getElementById('active-filters');
    if (!activeFiltersElement) return;

    const filters = [];
    
    if (this.currentCategory !== 'all') {
      filters.push(this.formatCategory(this.currentCategory));
    }
    if (this.activeFilters.price !== 'all') {
      filters.push(`Price: ${this.activeFilters.price}`);
    }
    if (this.activeFilters.dietary !== 'all') {
      filters.push(`${this.activeFilters.dietary.charAt(0).toUpperCase() + this.activeFilters.dietary.slice(1)}`);
    }
    if (this.activeFilters.search) {
      filters.push(`"${this.activeFilters.search}"`);
    }

    activeFiltersElement.textContent = filters.length > 0 ? ` • ${filters.join(' • ')}` : '';
  }

  // Clear all filters
  clearAllFilters() {
    this.currentCategory = 'all';
    this.activeFilters = {
      search: '',
      price: 'all',
      dietary: 'all',
      sort: 'name-asc'
    };
    
    // Reset UI elements
    document.getElementById('search-input').value = '';
    document.getElementById('price-filter').value = 'all';
    document.getElementById('dietary-filter').value = 'all';
    document.getElementById('sort-select').value = 'name-asc';
    
    // Reset category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
      btn.classList.remove('active', 'bg-primary', 'text-white');
      if (btn.textContent.trim().toLowerCase() === 'all items') {
        btn.classList.add('active', 'bg-primary', 'text-white');
      }
    });
    
    this.applyAllFilters();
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

  // Create grid item
  createGridItem(item, index, isInWishlist) {
    return `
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
            <button onclick="menuManager.toggleWishlist('${item.id}')" 
                    class="bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-all">
              <i class="${isInWishlist ? 'fas text-red-500' : 'far'} fa-heart"></i>
            </button>
          </div>
          
          <!-- Quick Add Overlay -->
          <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button onclick="menuManager.quickView('${item.id}')" 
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
                ${this.generateStars(item.rating || 4.5)}
              </div>
              <span class="text-xs text-gray-500">(${item.rating || 4.5})</span>
            </div>
            
            <button class="add-to-cart-btn bg-primary hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors flex items-center text-sm"
                    data-item-id="${item.id}">
              <i class="fas fa-plus mr-1"></i>
              Add
            </button>
          </div>
          
          <!-- Dietary Info -->
          <div class="flex gap-2 mt-3">
            ${this.getDietaryBadges(item)}
          </div>
        </div>
      </div>
    `;
  }

  // Create list item
  createListItem(item, index, isInWishlist) {
    return `
      <div class="menu-item bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 p-4 flex gap-4 animate__animated animate__fadeInUp"
           style="animation-delay: ${index * 0.05}s">
        <div class="relative w-32 h-32 flex-shrink-0">
          <img src="${item.image}" 
               alt="${item.name}" 
               class="w-full h-full object-cover rounded-lg"
               onerror="this.src='https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop'">
          
          <!-- Wishlist Button -->
          <button onclick="menuManager.toggleWishlist('${item.id}')" 
                  class="absolute top-2 right-2 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-all">
            <i class="${isInWishlist ? 'fas text-red-500' : 'far'} fa-heart"></i>
          </button>
        </div>
        
        <div class="flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between mb-2">
              <div>
                <h3 class="font-bold text-lg">${item.name}</h3>
                ${item.category ? `<span class="text-sm text-gray-500">${this.formatCategory(item.category)}</span>` : ''}
              </div>
              <span class="text-primary font-bold text-lg">${MarrakechFood.formatCurrency(item.price)}</span>
            </div>
            
            <p class="text-gray-600 text-sm mb-2">${item.description}</p>
            
            <!-- Rating and Dietary Info -->
            <div class="flex items-center justify-between mb-3">
              <div class="flex items-center gap-3">
                <div class="flex items-center">
                  <div class="text-yellow-500 text-sm mr-1">
                    ${this.generateStars(item.rating || 4.5)}
                  </div>
                  <span class="text-xs text-gray-500">(${item.rating || 4.5})</span>
                </div>
                <div class="flex gap-2">
                  ${this.getDietaryBadges(item)}
                </div>
              </div>
            </div>
          </div>
          
          <div class="flex items-center justify-between">
            <div class="text-xs text-gray-500">
              <i class="far fa-clock mr-1"></i>
              15-20 min
            </div>
            <div class="flex gap-2">
              <button onclick="menuManager.quickView('${item.id}')" 
                      class="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg font-medium text-sm transition-colors">
                <i class="fas fa-eye mr-1"></i>
                View
              </button>
              <button onclick="cartManager.addItem('${item.id}')" 
                      class="add-to-cart-btn bg-primary hover:bg-red-700 text-white px-3 py-2 rounded-lg font-medium text-sm transition-colors"
                      data-item-id="${item.id}">
                <i class="fas fa-cart-plus mr-1"></i>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Get dietary badges
  getDietaryBadges(item) {
    const badges = [];
    const name = item.name.toLowerCase();
    
    if (item.category === 'drinks') {
      badges.push('<span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Vegan</span>');
    }
    if (name.includes('chicken') || name.includes('beef') || name.includes('lamb')) {
      badges.push('<span class="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Halal</span>');
    }
    if (name.includes('vegetarian') || name.includes('salad') || name.includes('veggie')) {
      badges.push('<span class="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Vegetarian</span>');
    }
    if (name.includes('spicy') || name.includes('harissa')) {
      badges.push('<span class="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">Spicy</span>');
    }
    
    return badges.join('');
  }

  // Toggle wishlist
  toggleWishlist(itemId) {
    const index = this.wishlist.indexOf(itemId);
    
    if (index > -1) {
      this.wishlist.splice(index, 1);
      MarrakechFood.showNotification('Removed from wishlist', 'info');
    } else {
      this.wishlist.push(itemId);
      MarrakechFood.showNotification('Added to wishlist', 'success');
    }
    
    StorageManager.saveWishlist(this.wishlist);
    this.displayMenuItems(this.getFilteredItems());
  }

  // Update wishlist buttons
  updateWishlistButtons() {
    document.querySelectorAll('[onclick*="toggleWishlist"]').forEach(button => {
      const itemId = button.getAttribute('onclick').match(/'([^']+)'/)[1];
      const icon = button.querySelector('i');
      const isInWishlist = this.wishlist.includes(itemId);
      
      if (icon) {
        icon.className = isInWishlist ? 'fas fa-heart text-red-500' : 'far fa-heart';
      }
      button.classList.toggle('text-red-500', isInWishlist);
    });
  }

  // Get filtered items for display
  getFilteredItems() {
    let items = this.menuItems;
    
    if (this.currentCategory !== 'all') {
      items = items.filter(item => item.category === this.currentCategory);
    }
    
    console.log('Getting filtered items for category:', this.currentCategory, 'Result:', items.length);
    return items;
  }

  // Manual populate function for debugging
  populateMenu() {
    console.log('Manual menu population called');
    const items = StorageManager.getMenuItems();
    console.log('Retrieved items from storage:', items.length);
    this.menuItems = items;
    this.displayMenuItems(items);
  }

  // Global filter function for HTML onclick handlers
  function filterMenu(category) {
    if (window.menuManager) {
      window.menuManager.filterMenu(category);
    }
  }

  // Global populate function for manual debugging
  function populateMenu() {
    if (window.menuManager) {
      window.menuManager.populateMenu();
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
  console.log('Menu page DOM loaded');
  window.menuManager = new MenuManager();
  
  // Ensure menu is populated after a short delay
  setTimeout(() => {
    console.log('Delayed menu population check');
    const menuContainer = document.getElementById('menu-container');
    if (menuContainer && menuContainer.children.length === 0) {
      console.log('Menu container is empty, repopulating...');
      window.menuManager.populateMenu();
    }
  }, 1000);
  
  // Check URL parameters for category filter
  const urlCategory = MarrakechFood.getUrlParameter('category');
  if (urlCategory) {
    console.log('Applying URL category filter:', urlCategory);
    setTimeout(() => {
      filterMenu(urlCategory);
      
      // Update active button
      document.querySelectorAll('.category-btn').forEach(button => {
        button.classList.remove('active', 'bg-primary', 'text-white');
        if (button.textContent.trim().toLowerCase().includes(urlCategory.toLowerCase()) || 
            (urlCategory.toLowerCase() === 'all' && button.textContent.trim().toLowerCase().includes('all'))) {
          button.classList.add('active', 'bg-primary', 'text-white');
        }
      });
    }, 500);
  }
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MenuManager;
}