const express = require('express');
const router = express.Router();
const Person = require ('./../models/Person');
 
//POST route to add a new person
// '/'iska matalb hai ki ye route /person pe kaam karega kyuki server.js me humne app.use('/person', personRoutes) likha hai

router.post('/', async (req, res) => {
   try{
    
    const data = req.body; // ye line request body se data le rahi hai

    // create a new person document using the mongoose model

    const newPerson = new Person(data);
    
// save the person document to the database
const response = await newPerson.save();
console.log('data saved');
res.status (200).json (response); // ye line response me saved person document bhej rahi hai

}
catch (err) {
    console.log('Error details:', err);
   
    res.status(500).json({ error: 'Internal Server Error', details: error.message });
}
})

//GET route to add a new person
// "/'iska matalb hai ki ye route /person pe kaam karega kyuki server.js me humne app.use('/person', personRoutes) likha hai"

router.get('/', async (req, res) => {
    try {
        const data = await Person.find({});
        console.log('data fetched');
        res.status(200).json(data);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
})


 // person me jo work type hai uske basis pe data fetch karna
  
router.get('/:workType', async (req, res)=>{
    // workType ye ek tarah ka work type hai 
    try{
        const workType = req.params.workType; // ye line URL se workType parameter le rahi hai
        if ( workType == 'chef' || workType == 'manager' || workType == 'waiter'){

           const response = await Person.find({ work: workType});
              console.log ('response fetched');
                res.status (200).json (response);
         } else{
                    res.status (400).json ({ error: 'Invalid work type' });
                }
        }
    catch (err){
        console.log (err);
        res.status (500).json ({ error: 'Internal Server Error' });
    }
})

// UPDATE method usong PUT to update a person's details by ID


router.put('/:id', async (req, res) => {
    try {   
        const personId = req.params.id; // unique id ye line URL se person ID le rahi hai 
        const updatedPersonData = req.body; // ye line request body se update data le rahi hai         
        
    const response = await Person.findByIdAndUpdate(personId, updatedPersonData, { 
        new: true, // ye option updated document ko return karega
        runValidators: true // ye option ensure karega ki update data model ke schema ke according ho   
    })
    if(!response){
        return res.status(404).json({ error: 'Person not found' });
    }
    console.log ('data updated');
    res.status (200).json (response); // ye line response me updated person document bhej rahi hai
} catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
}
});


// DELETE method to delete a person by ID
router.delete('/:id', async (req, res) => {
    try {
        const personId = req.params.id; // ye line URL se person ID le rahi hai     
        const response = await Person.findByIdAndRemove(personId);
        if (!response) {
            return res.status(404).json({ error: 'Person not found' });
        }       
        console.log('data deleted');
        res.status(200).json({ message: 'Person deleted successfully' });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
}); 

module.exports = router;