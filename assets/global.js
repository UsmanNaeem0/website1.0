// Shopify global JavaScript file
// Basic cart and theme functionality

if (!window.theme) {
  window.theme = {};
}

// Cart functionality
window.theme.cart = {
  add: function(variantId, quantity = 1) {
    return fetch('/cart/add.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        id: variantId,
        quantity: quantity
      })
    }).then(response => response.json());
  },
  
  update: function(updates) {
    return fetch('/cart/update.js', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ updates })
    }).then(response => response.json());
  }
};

// Utility functions
window.theme.utils = {
  formatMoney: function(cents, format) {
    if (typeof cents === 'string') {
      cents = cents.replace('.', '');
    }
    const value = '';
    const placeholderRegex = /\{\{\s*(\w+)\s*\}\}/;
    const formatString = format || '${{amount}}';
    
    function formatWithDelimiters(number, precision, thousands, decimal) {
      thousands = thousands || ',';
      decimal = decimal || '.';
      
      if (isNaN(number) || number === null) {
        return 0;
      }
      
      number = (number / 100.0).toFixed(precision);
      
      const parts = number.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
      
      return parts.join(decimal);
    }
    
    const match = formatString.match(placeholderRegex);
    
    if (!match) {
      return formatString;
    }
    
    const formatValue = match[1];
    let number = formatWithDelimiters(cents, 2);
    
    if (formatValue === 'amount') {
      number = formatWithDelimiters(cents, 2);
    } else if (formatValue === 'amount_no_decimals') {
      number = formatWithDelimiters(cents, 0);
    } else if (formatValue === 'amount_with_comma_separator') {
      number = formatWithDelimiters(cents, 2, '.', ',');
    } else if (formatValue === 'amount_no_decimals_with_comma_separator') {
      number = formatWithDelimiters(cents, 0, '.', ',');
    }
    
    return formatString.replace(placeholderRegex, number);
  }
};

