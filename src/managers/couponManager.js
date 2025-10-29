const Coupon = require('../models/couponModel');

// Create
module.exports.createCoupon = (payload) => {
  return new Promise((resolve, reject) => {
    Coupon.create(payload)
      .then((result) => {
        resolve(JSON.parse(JSON.stringify(result)));
      })
      .catch((err) => {
        console.log('Error in createCoupon:', err);
        reject(err);
      });
  });
};

// Detail
module.exports.getCouponDetails = (payload) => {
  return new Promise((resolve, reject) => {
    Coupon.findOne(payload)
      .then((result) => {
        resolve(JSON.parse(JSON.stringify(result)));
      })
      .catch((err) => {
        console.log('Error in getCouponDetails:', err);
        reject(err);
      });
  });
};

// List
module.exports.getCouponList = (payload) => {
  return new Promise((resolve, reject) => {
    Coupon.find(payload)
      .then((result) => {
        resolve(JSON.parse(JSON.stringify(result)));
      })
      .catch((err) => {
        console.log('Error in getCouponList:', err);
        reject(err);
      });
  });
};

// Update
module.exports.updateCouponDetails = (searchQuery, updateQuery) => {
  return new Promise((resolve, reject) => {
    Coupon.updateOne(searchQuery, updateQuery)
      .then((result) => {
        resolve(JSON.parse(JSON.stringify(result)));
      })
      .catch((err) => {
        console.log('Error in updateCouponDetails:', err);
        reject(err);
      });
  });
};

// Delete
module.exports.deleteCoupon = (searchQuery) => {
  return new Promise((resolve, reject) => {
    Coupon.deleteOne(searchQuery)
      .then((result) => {
        resolve(JSON.parse(JSON.stringify(result)));
      })
      .catch((err) => {
        console.log('Error in deleteCoupon:', err);
        reject(err);
      });
  });
};
