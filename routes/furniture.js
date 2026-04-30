const express = require('express');
const router = express.Router();
const Furniture = require('../models/furniture');

router.get('/furniture', async (req, res) => {
    const furnitures = await Furniture.find({});
    res.render('furniture/index', { furnitures });
});

router.get('/furniture/:id', async (req, res) => {
    const furniture = await Furniture.findById(req.params.id);
    if (!furniture) return res.redirect('/furniture');
    res.render('furniture/show', { furniture });
});

router.put('/furniture/:id', async (req, res) => {
    const { price, image } = req.body;
    await Furniture.findByIdAndUpdate(req.params.id, { price, image }); 
    res.redirect(`/furniture/${req.params.id}`);
});


router.post('/furniture/:id/delete', async (req, res) => {
    await Furniture.findByIdAndDelete(req.params.id);
    res.redirect('/furniture');
});


router.get('/furniture/new', (req, res) => {
    res.render('furniture/new');
});

router.post('/furniture', async (req, res) => {
    const { furnitureName, price, image } = req.body;
    const newFurniture = new Furniture({ furnitureName, price, image });
    await newFurniture.save();
    res.redirect('/furniture');
});

module.exports = router;
