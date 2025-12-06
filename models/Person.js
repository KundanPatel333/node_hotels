const mongoose = require('mongoose');
// Define the schema for a Person
const personSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    age :{
        type: Number
    },
    work:{
        type: String,
        enum: ['chef', 'waiter', 'manager'],
        required: true

    },
    mobile:{
        type: String,
        required: true,
        
    },
    email:{
        type: String,
        required: true,
        unique: true
},
    address:{
        type: String,
        required: true
    },
    salary:{
        type: Number,
        required: true
    }


}); 
// Create and export the Person model
const Person = mongoose.model('Person', personSchema);
module.exports = Person;




    
    
