const express = require('express')
const router =express.Router();
const listController = require('../Controllers/listController')

router.post('/create',listController.listItem)

module.exports = router;