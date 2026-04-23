// routes/itemRoutes.js

const express = require('express');
const router = express.Router();
const { createItem , deleteItem, updateItems, selectItems} = require('../controllers/itemController');
// const logger = require('../middleware/logger');

router.post('/', createItem);
router.delete('/delete/:id', deleteItem);
router.put("/update/:id" , updateItems);
router.get("/items", selectItems);

module.exports = router;
