module.exports.getCartTotal = (cart) => {
    return cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };
  
  module.exports.calculateCartWiseDiscount = (cart, details) => {
    const total = this.getCartTotal(cart);
    if (total >= details.threshold) {
      return (total * details.discount) / 100;
    }
    return 0;
  };
  
  module.exports.calculateProductWiseDiscount = (cart, details) => {
    let discount = 0;
    cart.items.forEach((item) => {
      if (item.product_id === details.product_id) {
        discount += (item.price * item.quantity * details.discount) / 100;
      }
    });
    return discount;
  };
  
  module.exports.calculateBxGyDiscount = (cart, details) => {
    let discount = 0;
    const buyIds = details.buy_products.map((p) => p.product_id);
    const getIds = details.get_products.map((p) => p.product_id);
  
    let buyCount = 0;
    cart.items.forEach((item) => {
      if (buyIds.includes(item.product_id)) buyCount += item.quantity;
    });
  
    const repCount = Math.min(
      Math.floor(buyCount / details.buy_products[0].quantity),
      details.repition_limit
    );
  
    getIds.forEach((pid) => {
      const product = cart.items.find((i) => i.product_id === pid);
      if (product) {
        discount += repCount * product.price * details.get_products[0].quantity;
      }
    });
  
    return discount;
  };
  