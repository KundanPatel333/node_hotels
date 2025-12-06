
// ye line express module se humne server banane ke liye express ko import kiya hai
const express = require ('express');
const app = express();
const db = require ('./db'); // ye line db.js file ko import kar rahi hai jisme mongodb ka connection setup kiya gaya hai

// ye line body-parser module ko import kar rahi hai jisse hum request body ko parse kar sakte hain
const bodyParser = require ('body-parser');
app.use (bodyParser.json());


//// ye line Person model ko import kar rahi hai jisme person ka schema define kiya gaya hai
 

const MenuItem = require ('./models/MenuItem');

// is route se ye malum chalta hai ki user jo kuch mangega uska response kya hoga
app.get ('/', function (req , res) {
    res.send ('Hello sir welcome to my hotel');
});





// Import the router files
const personRoutes = require ('./routes/personRoutes');
const menuItemRoutes = require ('./routes/menuItemRoutes');
// Use the router files


app.use ('/person', personRoutes);  // yaha person common hai route hai jiske andar personRoutes ke sare routes aayenge
app.use ('/menu', menuItemRoutes); // yaha menu-items common route hai jiske andar menuItemRoutes ke sare routes aayenge 


// ye line likhni jaruri hai server ko start karne ke liye or isse ye malum chalta hai ki server kis port pe sun raha hai
app.listen(3000 , () => {
    console.log ('Server is running on port 3000');
});