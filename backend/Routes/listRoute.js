const express = require('express')
const router =express.Router();
const listController = require('../Controllers/listController');
const authMiddleware = require('../MiddleWare/authMiddleware');

router.get('/view',
  authMiddleware,
  listController.getListing)
router.post(
  '/create',
  authMiddleware, 
  listController.createListing)
router.post('/delete',
  authMiddleware,
  listController.deleteListing)
router.post('/purchase',
  authMiddleware,
  listController.purchaseListing)
router.post('/update',
  authMiddleware,
  listController.updateListing)


module.exports = router;