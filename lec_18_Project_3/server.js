import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";

const app = express();
app.use(express.urlencoded({extended:true})) //middleware
// ---------------- CLOUDINARY CONFIG ----------------
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: "dvzhndcuw",
  api_key: "859211725445238",
  api_secret: "27NGp_JoL9o-JsqIw83mLHlJ4_Q",
});

// ---------------- MONGODB CONNECTION ----------------

mongoose
  .connect(
    "mongodb+srv://amankazi455_db_user:vO3u1ll6de0LK893@cluster0.5bfn2b0.mongodb.net/",
    {
      dbName: "NodeJS_Mastery_Course",
    }
  )
  .then(() => console.log("MongoDB Connected.."))
  .catch((err) => console.log(err));

// ---------------- RENDERING LOGIN EJS ----------------
app.get("/", (req, res) => {
  res.render("login.ejs", { url: null });
});

// RENDERING REGISTER FILE
app.get("/register", (req, res) => {
  res.render("register.ejs", { url: null });
});

// ---------------- MULTER STORAGE ----------------
// (Using same logic as GitHub for correct handling)
const storage = multer.diskStorage({
  // destination removed (GitHub style)
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage });

// ---------------- MONGOOSE MODEL ----------------
const userSchema = new mongoose.Schema({
  name:String,
  email:String,
  password:String, 
  filename: String,
  public_id: String,
  imgUrl: String,
});



const User = mongoose.model("user", userSchema);

// ---------------- UPLOAD ROUTE ----------------
app.post("/register", upload.single("file"), async (req, res) => {
  const filePath = req.file.path;
  
const {name,email,password} = req.body;

  const cloudinaryRes = await cloudinary.uploader.upload(filePath, {
    folder: "NodeJS_Mastery_Course",
  });

  // Creating User
  const db = await User.create({
    name,
    email,
    password,
    filename: req.file.originalname,
    public_id: cloudinaryRes.public_id,
    imgUrl: cloudinaryRes.secure_url,
  });

  res.redirect('/')

 // res.render("register.ejs", { url: cloudinaryRes.secure_url });
});

app.post('/login',async(req,res)=>{ 
  const {email,password }= req.body;

// console.log("Printing the body",req.body)

  let user = await User.findOne({email})
  if(!user) res.render("login.ejs")
    else if(user.password != password){
     res.render("login.ejs")
    }
    else{
      res.render('profile.ejs',{user})
    }
})

// ---------------- SERVER ----------------
const port = 6969;
app.listen(port, () => console.log(`Server is running on port ${port}`));
