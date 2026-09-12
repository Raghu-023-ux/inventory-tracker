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


module.exports = router;