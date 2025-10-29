const CouponManager = require('../managers/couponManager');
const { calculateCartWiseDiscount, calculateProductWiseDiscount, calculateBxGyDiscount, getCartTotal } = require('../utils/couponUtils');

// ==================== CREATE COUPON ====================
module.exports.createCoupon = async (req, res) => {
  try {
    if (!req.body.payload) {
      return res.status(406).json({ success: false, message: 'Request data missing!' });
    }

    let params = req.body.payload;

    if (!params.code || !params.type || !params.details) {
      return res.status(406).json({ success: false, message: 'Required fields missing' });
    }

    const existingCoupon = await CouponManager.getCouponDetails({ code: params.code });
    if (existingCoupon) {
      return res.status(409).json({ success: false, message: 'Coupon code already exists' });
    }

    await CouponManager.createCoupon({
      code: params.code.trim(),
      type: params.type,
      details: params.details,
      expiration_date: params.expiration_date || null,
      is_active: true
    });

    res.status(200).json({ success: true, message: 'Coupon created successfully' });
  } catch (error) {
    res.status(409).json({ success: false, message: error.message });
  }
};

// ==================== UPDATE COUPON ====================
module.exports.updateCoupon = async (req, res) => {
  try {
    if (!req.body.payload) {
      return res.status(406).json({ success: false, message: 'Request data missing!' });
    }

    const params = req.body.payload;
    if (!params.id) {
      return res.status(406).json({ success: false, message: 'Coupon ID required' });
    }

    const existing = await CouponManager.getCouponDetails({ _id: params.id });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }

    const payload = {
      code: params.code || existing.code,
      type: params.type || existing.type,
      details: params.details || existing.details,
      is_active: params.is_active || existing.is_active,
      expiration_date: params.expiration_date || existing.expiration_date,
      updated_at: new Date()
    };

    await CouponManager.updateCouponDetails({ _id: params.id }, payload);

    res.status(200).json({ success: true, message: 'Coupon updated successfully' });
  } catch (error) {
    res.status(409).json({ success: false, message: error.message });
  }
};

// ==================== DELETE COUPON ====================
module.exports.deleteCoupon = async (req, res) => {
  try {
    if (!req.body.payload) {
      return res.status(406).json({ success: false, message: 'Request data missing!' });
    }

    const params = req.body.payload;
    if (!params.id) {
      return res.status(406).json({ success: false, message: 'Coupon ID required' });
    }

    const existing = await CouponManager.getCouponDetails({ _id: params.id });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }

    await CouponManager.deleteCoupon({ _id: params.id });
    res.status(200).json({ success: true, message: 'Coupon deleted successfully' });
  } catch (error) {
    res.status(409).json({ success: false, message: error.message });
  }
};

// ==================== LIST COUPONS ====================
module.exports.getCouponList = async (req, res) => {
  try {
    const list = await CouponManager.getCouponList({});
    res.status(200).json({ success: true, data: list });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// ==================== GET COUPON DETAIL ====================
module.exports.getCouponDetail = async (req, res) => {
  try {
    if (!req.query.payload) {
      return res.status(406).json({ success: false, message: 'Request data missing!' });
    }

    const params = JSON.parse(req.query.payload);
    if (!params.id) {
      return res.status(406).json({ success: false, message: 'Coupon ID required' });
    }

    const coupon = await CouponManager.getCouponDetails({ _id: params.id });
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }

    res.status(200).json({ success: true, data: coupon });
  } catch (error) {
    res.status(409).json({ success: false, message: error.message });
  }
};

// ==================== GET APPLICABLE COUPONS ====================
module.exports.getApplicableCoupons = async (req, res) => {
  try {
    if (!req.body.cart) {
      return res.status(406).json({ success: false, message: 'Cart missing in request' });
    }

    const coupons = await CouponManager.getCouponList({ is_active: true });
    const cart = req.body.cart;
    const applicable = [];

    for (const c of coupons) {
      let discount = 0;
      if (c.type === 'cart-wise') {
        discount = calculateCartWiseDiscount(cart, c.details);
      }

      if (c.type === 'product-wise') {
        discount = calculateProductWiseDiscount(cart, c.details);
      }

      if (c.type === 'bxgy') {
        discount = calculateBxGyDiscount(cart, c.details);
      }

      if (discount > 0) {
        applicable.push({ coupon_id: c._id, type: c.type, discount });
      }
    }

    res.status(200).json({ success: true, applicable_coupons: applicable });
  } catch (error) {
    res.status(409).json({ success: false, message: error.message });
  }
};

// ==================== APPLY COUPON ====================
module.exports.applyCoupon = async (req, res) => {
  try {
    const { cart } = req.body;
    const { id } = req.params;

    const coupon = await CouponManager.getCouponDetails({ _id: id });
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Coupon not found' });
    }

    let discount = 0;
    if (coupon.type === 'cart-wise') {
        discount = calculateCartWiseDiscount(cart, coupon.details);
    }

    if (coupon.type === 'product-wise') {
        discount = calculateProductWiseDiscount(cart, coupon.details);
    }

    if (coupon.type === 'bxgy') {
        discount = calculateBxGyDiscount(cart, coupon.details);
    }

    const totalPrice = getCartTotal(cart);
    const finalPrice = totalPrice - discount;

    res.status(200).json({
      success: true,
      updated_cart: {
        items: cart.items,
        total_price: totalPrice,
        total_discount: discount,
        final_price: finalPrice
      }
    });
  } catch (error) {
    res.status(409).json({ success: false, message: error.message });
  }
};
