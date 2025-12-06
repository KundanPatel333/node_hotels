const express = require('express');
const router = express.Router();
const MenuItem = require ('./../models/MenuItem');


// Post route to add a new menu item
// '/'iska matlb hai ki ye route /menu pe kaam karega kyuki server.js me humne app.use('/menu', menuItemRoutes) likha hai

router.post ('/', async(req,res)=>{
    try{
        const data = req.body; // ye line request body se data le rahi hai
        const newMenu = new MenuItem(data);
        const response = await newMenu.save();
        console.log ('data saved');
        res.status(200).json(response);

    }
    catch (err){
        console.log (err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})


// GET method to get all menu items

// "/'iska matlb hai ki ye route /menu pe kaam karega kyuki server.js me humne app.use('/menu', menuItemRoutes) likha hai"

router.get('/',async(req,res)=>{
    try{
        const data = await MenuItem.find({});
        console.log('data fetched');
        res.status(200).json(data);
    }
    catch(err){
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})
module.exports = router;