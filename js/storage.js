// LocalStorage Management for Marrakech Food Delivery

// Storage Keys
const STORAGE_KEYS = {
  MENU_ITEMS: 'marrakech_menu_items',
  CART: 'marrakech_cart',
  ORDERS: 'marrakech_orders',
  CURRENT_ORDER: 'marrakech_current_order',
  USER_PREFERENCES: 'marrakech_user_preferences',
  WISHLIST: 'marrakech_wishlist'
};

// Default Menu Items
const DEFAULT_MENU_ITEMS = [
  {
    id: 'pizza-margherita',
    name: 'Margherita Pizza',
    price: 65.00,
    description: 'Fresh mozzarella, tomato sauce, basil on crispy thin crust',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'pizza-moroccan',
    name: 'Moroccan Pizza',
    price: 75.00,
    description: 'Spiced lamb, olives, preserved lemon, feta cheese',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'burger-classic',
    name: 'Classic Burger',
    price: 55.00,
    description: 'Beef patty, lettuce, tomato, onion, special sauce',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1568901346376-44cba02769cb?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'burger-moroccan',
    name: 'Moroccan Burger',
    price: 65.00,
    description: 'Spiced beef patty, harissa mayo, caramelized onions',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1582693858518-3e8136d322c7?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'tajine-chicken',
    name: 'Chicken Tajine',
    price: 85.00,
    description: 'Tender chicken with preserved lemons, olives, and aromatic spices',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'tajine-lamb',
    name: 'Lamb Tajine',
    price: 95.00,
    description: 'Slow-cooked lamb with prunes, almonds, and traditional spices',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1546833999-b03f3e44c9e2?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'couscous-royal',
    name: 'Royal Couscous',
    price: 90.00,
    description: 'Steamed couscous with vegetables, chicken, and merguez sausages',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1586201375761-838650a14fd0?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'pastilla',
    name: 'Chicken Pastilla',
    price: 80.00,
    description: 'Sweet and savory pie with chicken, almonds, and cinnamon sugar',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'harira-soup',
    name: 'Harira Soup',
    price: 35.00,
    description: 'Traditional Moroccan soup with lentils, tomatoes, and fresh herbs',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1547592166-3ac0772f5c5a?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'moroccan-salad',
    name: 'Moroccan Salad',
    price: 40.00,
    description: 'Fresh mixed greens with Moroccan dressing and grilled vegetables',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'breakfast-moroccan',
    name: 'Moroccan Breakfast',
    price: 45.00,
    description: 'Baghrir pancakes, honey, olives, cheese, and fresh mint tea',
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'shakshuka',
    name: 'Shakshuka',
    price: 50.00,
    description: 'Eggs poached in spiced tomato sauce with fresh herbs',
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1586232901368-f9ee7c58b0e7?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'msemen',
    name: 'Msemen Pancakes',
    price: 35.00,
    description: 'Flaky Moroccan pancakes served with honey and butter',
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'mint-tea',
    name: 'Moroccan Mint Tea',
    price: 15.00,
    description: 'Traditional sweet mint tea with fresh spearmint leaves',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1534487629-4111c847e324?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'fresh-orange',
    name: 'Fresh Orange Juice',
    price: 20.00,
    description: 'Freshly squeezed Moroccan oranges - 100% natural',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'avocado-smoothie',
    name: 'Avocado Smoothie',
    price: 35.00,
    description: 'Creamy avocado smoothie with honey and toasted almonds',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1589301767940-869188a905a3?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'coffee-moroccan',
    name: 'Moroccan Coffee',
    price: 18.00,
    description: 'Spiced Arabic coffee with cardamom and hints of cinnamon',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'kefta-tagine',
    name: 'Kefta Tajine',
    price: 75.00,
    description: 'Spiced meatballs in tomato sauce with eggs',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'vegetarian-tagine',
    name: 'Vegetarian Tajine',
    price: 65.00,
    description: 'Mixed vegetables, chickpeas, and apricots in aromatic spices',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'grilled-chicken',
    name: 'Grilled Chicken',
    price: 70.00,
    description: 'Moroccan-spiced grilled chicken with roasted vegetables',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'sandwich-moroccan',
    name: 'Moroccan Sandwich',
    price: 45.00,
    description: 'Spiced meat or vegetables in Moroccan bread with sauces',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'beef-tagine',
    name: 'Beef Prune Tajine',
    price: 95.00,
    description: 'Slow-cooked beef with sweet prunes and toasted almonds',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1546833999-b03f3e44c9e2?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'fish-tagine',
    name: 'Fish Chermoula',
    price: 85.00,
    description: 'Fresh fish with chermoula marinade and vegetables',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1496116218687-511012aa5f23?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'kebab-chicken',
    name: 'Chicken Brochettes',
    price: 65.00,
    description: 'Marinated chicken skewers with grilled vegetables',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1562967914-eb82221dfb92?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'kebab-lamb',
    name: 'Lamb Brochettes',
    price: 75.00,
    description: 'Tender lamb skewers with Moroccan spices and herbs',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'briouats-chicken',
    name: 'Chicken Briouats',
    price: 40.00,
    description: 'Crispy pastry rolls filled with spiced chicken and almonds',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'briouats-cheese',
    name: 'Cheese Briouats',
    price: 35.00,
    description: 'Crispy pastry triangles with goat cheese and honey',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1586201375761-838650a14fd0?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'zaalouk',
    name: 'Zaalouk Salad',
    price: 30.00,
    description: 'Smoked eggplant salad with tomatoes and garlic',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'taktouka',
    name: 'Taktouka Salad',
    price: 25.00,
    description: 'Cooked tomatoes and bell peppers with spices',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'carrot-salad',
    name: 'Moroccan Carrot Salad',
    price: 25.00,
    description: 'Spiced carrot salad with citrus and fresh herbs',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f20dd9a6?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'beet-salad',
    name: 'Beetroot Salad',
    price: 30.00,
    description: 'Roasted beets with orange and cumin dressing',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1464349095431-e9b21285d529?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'hummus',
    name: 'Moroccan Hummus',
    price: 35.00,
    description: 'Creamy chickpea dip with tahini and olive oil',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'khobz-bread',
    name: 'Moroccan Bread',
    price: 15.00,
    description: 'Freshly baked traditional Moroccan flatbread',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'pancake-baghrir',
    name: 'Baghrir Pancakes',
    price: 30.00,
    description: 'Thousand-hole pancakes with butter and honey',
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'harcha',
    name: 'Harcha',
    price: 25.00,
    description: 'Semolina flatbread with butter and honey',
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1586201375761-838650a14fd0?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'eggs-berber',
    name: 'Berber Eggs',
    price: 40.00,
    description: 'Eggs cooked with tomatoes, peppers, and spices',
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1586239850530-be8a29c5b4d8?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'pomegranate-juice',
    name: 'Pomegranate Juice',
    price: 25.00,
    description: 'Fresh pomegranate juice - rich and antioxidant',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'lemonade-mint',
    name: 'Mint Lemonade',
    price: 20.00,
    description: 'Refreshing lemonade with fresh mint leaves',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'almond-milk',
    name: 'Almond Milk Drink',
    price: 30.00,
    description: 'Traditional almond milk with orange blossom water',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1528975482016-f49eeebf22af?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'date-milk',
    name: 'Date Milkshake',
    price: 35.00,
    description: 'Creamy milkshake with Medjool dates and vanilla',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1551024601-b1d64c8e5197?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'vegetarian-couscous',
    name: 'Vegetarian Couscous',
    price: 65.00,
    description: 'Couscous with seven vegetables and chickpeas',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1586201375761-838650a14fd0?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'mechoui-lamb',
    name: 'Mechoui Lamb',
    price: 120.00,
    description: 'Slow-roasted whole lamb with spices and herbs',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1546833999-b03f3e44c9e2?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'merguez-sandwich',
    name: 'Merguez Sandwich',
    price: 50.00,
    description: 'Spicy lamb sausage sandwich with harissa and fries',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'stuffed-peppers',
    name: 'Stuffed Bell Peppers',
    price: 55.00,
    description: 'Bell peppers stuffed with rice, meat, and herbs',
    category: 'dinner',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'olive-salad',
    name: 'Moroccan Olive Mix',
    price: 20.00,
    description: 'Assorted olives with herbs and lemon',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'fava-bean-salad',
    name: 'Fava Bean Salad',
    price: 35.00,
    description: 'Fresh fava beans with cumin and olive oil',
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1464349095431-e9b21285d529?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'watermelon-juice',
    name: 'Watermelon Juice',
    price: 18.00,
    description: 'Fresh watermelon juice with mint',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?w=400&h=300&fit=crop',
    available: true
  },
  {
    id: 'ginger-tea',
    name: 'Ginger Tea',
    price: 15.00,
    description: 'Spiced ginger tea with honey and lemon',
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1534487629-4111c847e324?w=400&h=300&fit=crop',
    available: true
  }
];

// Storage Manager Class
class StorageManager {
  // Initialize storage with default data if empty
  static initializeStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.MENU_ITEMS)) {
      this.setMenuItems(DEFAULT_MENU_ITEMS);
    }
    
    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
      this.setCart({ items: [], subtotal: 0 });
    }
    
    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
      this.setOrders([]);
    }
  }

  // Get and Set Menu Items
  static getMenuItems() {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.MENU_ITEMS);
      console.log('Storage key:', STORAGE_KEYS.MENU_ITEMS);
      console.log('Stored data exists:', !!stored);
      
      if (stored) {
        const parsed = JSON.parse(stored);
        console.log('Parsed items from storage:', parsed.length);
        return parsed;
      } else {
        console.log('No stored items found, using defaults');
        this.setMenuItems(DEFAULT_MENU_ITEMS);
        return DEFAULT_MENU_ITEMS;
      }
    } catch (error) {
      console.error('Error getting menu items:', error);
      console.log('Using default menu items due to error');
      this.setMenuItems(DEFAULT_MENU_ITEMS);
      return DEFAULT_MENU_ITEMS;
    }
  }

  static setMenuItems(items) {
    try {
      localStorage.setItem(STORAGE_KEYS.MENU_ITEMS, JSON.stringify(items));
    } catch (error) {
      console.error('Error setting menu items:', error);
    }
  }

  // Get and Set Cart
  static getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '{"items": [], "subtotal": 0}');
    } catch (error) {
      console.error('Error getting cart:', error);
      return { items: [], subtotal: 0 };
    }
  }

  static setCart(cart) {
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    } catch (error) {
      console.error('Error setting cart:', error);
    }
  }

  // Get and Set Orders
  static getOrders() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
    } catch (error) {
      console.error('Error getting orders:', error);
      return [];
    }
  }

  static setOrders(orders) {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch (error) {
      console.error('Error setting orders:', error);
    }
  }

  // Get and Set Current Order
  static getCurrentOrder() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_ORDER) || 'null');
    } catch (error) {
      console.error('Error getting current order:', error);
      return null;
    }
  }

  static setCurrentOrder(order) {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_ORDER, JSON.stringify(order));
    } catch (error) {
      console.error('Error setting current order:', error);
    }
  }

  // Get and Set User Preferences
  static getUserPreferences() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES) || '{}');
    } catch (error) {
      console.error('Error getting user preferences:', error);
      return {};
    }
  }

  static setUserPreferences(preferences) {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences));
    } catch (error) {
      console.error('Error setting user preferences:', error);
    }
  }

  // Utility Methods
  static clearAllData() {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    this.initializeStorage();
  }

  static getStorageSize() {
    let totalSize = 0;
    for (let key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        totalSize += localStorage[key].length + key.length;
      }
    }
    return totalSize;
  }

  // Get and Set Wishlist
  static getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]');
    } catch (error) {
      console.error('Error getting wishlist:', error);
      return [];
    }
  }

  static saveWishlist(wishlist) {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    } catch (error) {
      console.error('Error saving wishlist:', error);
    }
  }

  // Export/Import functionality
  static exportData() {
    const data = {
      menuItems: this.getMenuItems(),
      cart: this.getCart(),
      orders: this.getOrders(),
      currentOrder: this.getCurrentOrder(),
      userPreferences: this.getUserPreferences(),
      wishlist: this.getWishlist()
    };
    return JSON.stringify(data, null, 2);
  }

  static importData(jsonData) {
    try {
      const data = JSON.parse(jsonData);
      
      if (data.menuItems) this.setMenuItems(data.menuItems);
      if (data.cart) this.setCart(data.cart);
      if (data.orders) this.setOrders(data.orders);
      if (data.currentOrder) this.setCurrentOrder(data.currentOrder);
      if (data.userPreferences) this.setUserPreferences(data.userPreferences);
      if (data.wishlist) this.saveWishlist(data.wishlist);
      
      return true;
    } catch (error) {
      console.error('Error importing data:', error);
      return false;
    }
  }
}

// Initialize storage when the script loads
document.addEventListener('DOMContentLoaded', () => {
  StorageManager.initializeStorage();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = StorageManager;
}