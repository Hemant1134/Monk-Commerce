const express = require('express');
const CouponController = require('../controllers/couponController');
const router = express.Router();


router.post('/create',          CouponController.createCoupon);
router.post('/update',          CouponController.updateCoupon);
router.post('/delete',          CouponController.deleteCoupon);
router.get('/list',             CouponController.getCouponList);
router.get('/detail',           CouponController.getCouponDetail);
router.post('/applicable',      CouponController.getApplicableCoupons);
router.post('/apply/:id',       CouponController.applyCoupon);

module.exports = router;
