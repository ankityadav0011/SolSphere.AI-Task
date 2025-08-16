const express = require('express');
const router = express.Router();
const { reportStatus, listMachines } = require('../controllers/machine');

router.post('/report', reportStatus);
router.get('/list', listMachines);

module.exports = router;
