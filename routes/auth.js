const express = require('express');
const router = express.Router();
const User = require('../models/user');
const passport = require('passport');

router.get('/register', (req, res) => {
    res.render('auth/register');
});

router.post('/register', async (req, res) => {
    try {
        const { username, password, isBuyer, age, phoneNumber, favColor } = req.body;
        const user = new User({ username, isBuyer: isBuyer === 'true', age, phoneNumber, favColor });
        const registeredUser = await User.register(user, password);
        req.login(registeredUser, err => {
            if(err) return next(err);
            res.redirect('/furniture');
        });
    } catch(e) {
        console.log(e);
        res.redirect('/register');
    }
});

router.get('/login', (req, res) => {
    res.render('auth/login');
});

router.post('/login', passport.authenticate('local', { failureRedirect: '/login' }), (req, res) => {
    res.redirect('/furniture');
});

router.get('/logout', (req, res, next) => {
    req.logout(req.user, err => {
        if(err) return next(err);
        res.redirect('/furniture');
    });
});

module.exports = router;
