# AGENTS.md - Marrakech Food Delivery Project

This file contains guidelines and commands for agentic coding agents working on this HTML5, Tailwind CSS, and Vanilla JavaScript restaurant ordering website.

## Project Overview
- **Stack**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Purpose**: Full-featured Restaurant Ordering & Home Delivery website
- **Data Storage**: LocalStorage (simulated backend)
- **Design**: Mobile-first, optimized for smartphones

## Build & Development Commands

Since this is a static HTML/CSS/JS project, there are no traditional build commands. Use these for development:

### Local Development
```bash
# Start a local development server (recommended)
npx serve . -p 3000

# Alternative: Python simple server
python -m http.server 8000

# Alternative: Live Server in VS Code
# Use the Live Server extension
```

### Testing
```bash
# No automated test framework configured
# Manual testing required:
# 1. Test LocalStorage persistence
# 2. Test mobile responsiveness
# 3. Test cart functionality
# 4. Test checkout flow
```

### Linting & Code Quality
```bash
# HTML validation
npx html-validate *.html

# CSS linting (if Stylelint added)
npx stylelint "**/*.css"

# JavaScript linting (if ESLint added)
npx eslint "*.js"
```

## Code Style Guidelines

### HTML Structure
- Use semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Follow mobile-first responsive design principles
- Include proper meta tags for viewport and SEO
- Use clean, indented structure with 2-space tabs
- Add meaningful alt text for all images

### CSS/Tailwind Guidelines
- Use Tailwind CSS utility classes primarily
- Add custom CSS only for complex animations or specific overrides
- Follow mobile-first approach: `sm:`, `md:`, `lg:`, `xl:` prefixes
- Use consistent spacing scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64)
- Color scheme: Use warm, appetizing colors (reds, oranges, yellows) for food
- Typography: Clean, readable fonts with proper hierarchy

### JavaScript Conventions
- Use modern ES6+ features (arrow functions, destructuring, template literals)
- Follow functional programming patterns where possible
- Use descriptive variable and function names (camelCase)
- Implement proper error handling with try-catch blocks
- Use LocalStorage API for data persistence
- Modular code with separate concerns (menu, cart, checkout, etc.)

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
- Provide user-friendly error messages
- Implement fallbacks for missing data
- Use console.error for debugging, but don't expose to users
- Handle network errors gracefully for image loading

### Performance Guidelines
- Optimize images for web (use Unsplash with appropriate sizing)
- Implement lazy loading for menu items
- Minimize DOM manipulations
- Use event delegation for dynamic content
- Cache frequently accessed LocalStorage data

### Accessibility
- Use proper ARIA labels for interactive elements
- Ensure keyboard navigation support
- Provide sufficient color contrast
- Add focus states for all interactive elements
- Use semantic HTML for screen readers

### Security Considerations
- Sanitize all user inputs before storing in LocalStorage
- Validate phone numbers and addresses
- Use HTTPS for all external resources
- Implement XSS protection for dynamic content

### WhatsApp Integration
- Format WhatsApp messages properly
- Include order details in WhatsApp message
- Use WhatsApp API URL format: `https://wa.me/212XXXXXXXXX?text=message`
- URL-encode all message content

### Animation Guidelines
- Use Animate.css for entrance animations
- Implement smooth transitions for cart drawer
- Add success animations (confetti/checkmark) for orders
- Keep animations subtle and performance-friendly
- Respect user's `prefers-reduced-motion` setting

## Testing Checklist
- [ ] LocalStorage persistence across page refreshes
- [ ] Mobile responsiveness on all pages
- [ ] Cart add/remove functionality
- [ ] Menu filtering by category
- [ ] Checkout form validation
- [ ] WhatsApp integration working
- [ ] Order tracking display
- [ ] Success animations trigger correctly
- [ ] Smooth scrolling behavior
- [ ] Image loading and fallbacks

## Common Issues & Solutions
- **LocalStorage cleared**: Implement data recovery warnings
- **Cart not updating**: Check event listeners and DOM updates
- **Images not loading**: Verify Unsplash URLs and implement fallbacks
- **Mobile menu issues**: Test viewport meta tag and responsive breakpoints
- **WhatsApp formatting**: Ensure proper URL encoding and message structure