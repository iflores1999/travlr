const express = require('express');
const router = express.Router();

const ctrlTraveller = require('../controllers/traveller');

router.get('/', ctrlTraveller.home);

module.exports = router;