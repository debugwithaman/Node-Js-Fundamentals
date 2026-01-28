import { Url } from '../Models/Url.js';
import shortid from 'shortid';

export const shortUrl = async (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) return res.status(400).json({ message: "longUrl is required" });

  const shortCode = shortid.generate();
  const shortUrl = `http://localhost:6969/${shortCode}`;

  const newUrl = new Url({ shortCode, shortUrl, longUrl });
  await newUrl.save();

  console.log("Short URL Saved =", newUrl);
  res.render("index.ejs", { shortUrl });
};

export const getOriginalUrl = async (req, res) => {
  const shortCode = req.params.shortCode;
  const originalUrl = await Url.findOne({ shortCode });

  if (originalUrl) {
    return res.redirect(originalUrl.longUrl);
  } else {
    return res.json({ message: "Invalid ShortCode.." });
  }
};
