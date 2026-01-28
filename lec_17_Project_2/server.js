import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import path from "path";

const app = express();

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

// ---------------- RENDER EJS ----------------
app.get("/", (req, res) => {
  res.render("index.ejs", { url: null });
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
const imageSchema = new mongoose.Schema({
  filename: String,
  public_id: String,
  imgUrl: String,
});

const File = mongoose.model("cloudinary", imageSchema);

// ---------------- UPLOAD ROUTE ----------------
app.post("/upload", upload.single("file"), async (req, res) => {
  const filePath = req.file.path;

  const cloudinaryRes = await cloudinary.uploader.upload(filePath, {
    folder: "NodeJS_Mastery_Course",
  });

  // save correct fields to DB
  await File.create({
    filename: req.file.originalname,
    public_id: cloudinaryRes.public_id,
    imgUrl: cloudinaryRes.secure_url,
  });

  res.render("index.ejs", { url: cloudinaryRes.secure_url });
});

// ---------------- SERVER ----------------
const port = 6969;
app.listen(port, () => console.log(`Server is running on port ${port}`));
