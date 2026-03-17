/**
 * Utilities for Product Management
 */

// Format currency to USD
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

// Format date and time
function formatDateTime(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
}

// Validate product data
function validateProductData(data) {
  const errors = [];

  if (!data.name || data.name.trim() === '') {
    errors.push('Product name is required');
  }

  if (!data.price || isNaN(data.price) || parseFloat(data.price) <= 0) {
    errors.push('Price must be a positive number');
  }

  if (!data.unit_in_stock || isNaN(data.unit_in_stock) || parseInt(data.unit_in_stock) < 0) {
    errors.push('Unit in stock must be a non-negative number');
  }

  return {
    isValid: errors.length === 0,
    errors: errors
  };
}

module.exports = {
  formatCurrency,
  formatDateTime,
  validateProductData
};
