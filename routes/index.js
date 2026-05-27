var express = require('express');
var router = express.Router();
router.get('/', function(req, res) {
  res.json({ message: 'API Gateway - Chindika Febryola - 232410103084' });
});
module.exports = router;
