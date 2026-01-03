# AGENTS.md - Marrakech Food Delivery

**Stack**: HTML5, Tailwind CSS, Vanilla JavaScript | **Storage**: LocalStorage | **Design**: Mobile-first

## Commands

### Development
```bash
npx serve . -p 3000              # Local server (recommended)
python -m http.server 8000       # Alternative server
```

### Validation
```bash
npx html-validate *.html         # HTML validation
npx stylelint "**/*.css"         # CSS linting (if configured)
npx eslint "*.js"                # JavaScript linting (if configured)
```

### Testing (Manual)
- LocalStorage persistence across refreshes
- Mobile responsiveness (≤768px breakpoint)
- Cart add/remove functionality
- Checkout form validation
- WhatsApp integration

## Code Style Guidelines

### HTML & CSS
- Use semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Mobile-first responsive design: `sm:`, `md:`, `lg:`, `xl:` prefixes
- Tailwind CSS utilities primarily, custom CSS only for animations/overrides
- 2-space indentation, meaningful alt text for images
- Warm appetizing colors (reds, oranges, yellows) for food theme

### JavaScript
- ES6+ features: arrow functions, destructuring, template literals
- camelCase variables/functions, UPPER_SNAKE_CASE constants
- Modular code with separate concerns (menu, cart, checkout, storage)
- Use StorageManager for LocalStorage operations
- Global MarrakechFood object for shared utilities

### File Organization
```
/
├── index.html          # Main landing page
├── menu.html           # Menu and ordering page
├── checkout.html       # Checkout form
├── order-success.html  # Order confirmation
├── css/
│   ├── tailwind.min.css
│   └── custom.css      # Custom styles and animations
├── js/
│   ├── main.js         # Core functionality
│   ├── menu.js         # Menu filtering and display
│   ├── cart.js         # Shopping cart logic
│   ├── checkout.js     # Checkout form handling
│   └── storage.js      # LocalStorage utilities
└── assets/
    ├── images/         # Food images from Unsplash
    └── icons/          # FontAwesome icons
```

### LocalStorage Data Structure

#### Menu Items
```javascript
{
  "id": "unique-id",
  "name": "Item Name",
  "price": 12.99,
  "description": "Appetizing description",
  "category": "breakfast|lunch|dinner|drinks",
  "image": "https://images.unsplash.com/...",
  "available": true
}
```

#### Orders
```javascript
{
  "orderId": "unique-order-id",
  "customer": {
    "fullName": "Customer Name",
    "whatsapp": "+212XXXXXXXXX",
    "address": "Full delivery address"
  },
  "items": [...],
  "total": 25.98,
  "status": "pending|preparing|ready|delivered",
  "timestamp": "2026-01-02T12:00:00Z"
}
```

#### Cart
```javascript
{
  "items": [
    {
      "id": "item-id",
      "quantity": 2,
      "price": 12.99
    }
  ],
  "subtotal": 25.98
}
```

### Naming Conventions
- **Files**: kebab-case (e.g., `order-success.html`)
- **CSS Classes**: kebab-case for custom classes, Tailwind utilities for styling
- **JavaScript Variables**: camelCase (e.g., `cartItems`, `orderTotal`)
- **Functions**: descriptive verbs (e.g., `addToCart`, `calculateTotal`, `filterMenu`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `STORAGE_KEYS`, `API_ENDPOINTS`)

### Error Handling
- Always validate LocalStorage data before use
- Provide user-friendly error messages via `showNotification()`
- Implement fallbacks for missing data
- Use console.error for debugging, but don't expose to users
- Handle network errors gracefully for image loading

### Performance, Accessibility & Security
- Optimize images (Unsplash sizing), implement lazy loading
- Minimize DOM manipulations, use event delegation
- Cache LocalStorage data, sanitize user inputs
- Use ARIA labels, ensure keyboard navigation
- Provide color contrast, add focus states
- Validate phone/addresses, use HTTPS, XSS protection

### WhatsApp Integration
- Format messages properly, include order details
- Use API URL: `https://wa.me/212XXXXXXXXX?text=message`
- URL-encode all message content

### Animation Guidelines
- Use Animate.css for entrance animations
- Smooth cart drawer transitions, success animations
- Keep animations subtle, respect `prefers-reduced-motion`

## Testing Checklist
- [ ] LocalStorage persistence across refreshes
- [ ] Mobile responsiveness (≤768px breakpoint)
- [ ] Cart add/remove functionality
- [ ] Menu filtering by category
- [ ] Checkout form validation
- [ ] WhatsApp integration working
- [ ] Order tracking display
- [ ] Success animations trigger
- [ ] Smooth scrolling behavior
- [ ] Image loading and fallbacks

## Common Issues & Solutions
- **LocalStorage cleared**: Data recovery warnings
- **Cart not updating**: Check event listeners/DOM updates
- **Images not loading**: Verify Unsplash URLs/fallbacks
- **Mobile menu issues**: Test viewport meta tag/breakpoints
- **WhatsApp formatting**: Proper URL encoding/message structure