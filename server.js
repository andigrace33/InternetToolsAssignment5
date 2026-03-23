const express = require("express");
const app = express();
const multer  = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, '\public')
  },
  filename: function (req, file, cb) {
    let filename = req.body.filename;
    let extension = path.extname(file.originalname);
    cb(null, filename + '.png');
  }
})

const upload = multer({ storage: storage })
//const upload = multer({ dest: '\public' })
app.use(express.json());
app.use(express.static("public")); // allow images to be served

// API route to return the correct image
app.get("/api/getImage", (req, res) => {
    const name = req.query.name.toLowerCase();  //name = jerry

    let image = "tomandjerry.jpg";

    if (name.includes("tom")) image = "tom.png";
    if (name.includes("jerry")) image = "jerry.png";
    if (name.includes("dog")) image = "dog.png";

    //response sending url back to front end
    res.json({ url: "/" + image });  

});

//multer upload
app.post('/api/upload', upload.single('file'), (req, res) => {
    
    console.log(req.file); 
    

});


// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});


