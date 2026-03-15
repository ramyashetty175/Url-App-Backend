const { nanoid } = require('nanoid');
const { addMinutes } = require("date-fns");
const Url = require('../models/url-model');

const urlCtlr = {};
urlCtlr.create = async(req,res) => { 
   try {
      const expireTime = addMinutes(new Date(), 1);
      const url = new Url({
         longUrl: req.body.longUrl,
         shortCode: nanoid(6),
         clickCount: 0,
         expiresAt: expireTime,
         isDeleted: req.body.isDeleted
      })
      await url.save();
      res.status(201).json({ shortCode: url.shortCode, shorturl: `http://localhost:3000/${url.shortCode}` });
   }catch(err) {
      console.log(err);
      res.status(500).json("Internal server error");
   }
}

urlCtlr.show = async(req,res) => {
   const shortCode = req.params.shortCode;
   try {
      const url = await Url.findOne({ shortCode: shortCode });
      if(!url) {
         res.status(404).json("Short URL not found");
      }
      if(url.expiresAt < new Date()) {
         res.status(410).json("This URL has expired");
      }
      url.clickCount++;
      await url.save();
      res.redirect(302, url.longUrl);
   }catch(err) {
      res.status(500).json("Internal server Error"); 
   }
}

urlCtlr.find = async(req,res) => {
   const shortCode = req.params.shortCode;
   try {
      const url = await Url.findOne({ shortCode: shortCode });
      if(url.isDeleted===false) {
         await url.save();
         res.status(201).json({ shortCode: url.shortCode,longUrl: url.longUrl,clickCount: url.clickCount,createdAt: url.createdAt });
      }else{
         res.status(404).json("record not found");
      }
   }catch(err) {
      res.status(500).json("Internal server Error");
   }
}

urlCtlr.remove = async(req,res) => {
   const shortCode = req.params.shortCode;
   try{
      const url = await Url.findOne({ shortCode: shortCode });
      if(url.isDeleted === false){
         url.isDeleted = true;
         await url.save()
         res.status(201).json("record is deleted");
      }else{
         res.status(201).json({ shortCode: url.shortCode });
      }
   }catch(err){
      res.status(500).json("Internal server Error");
      console.log(err);
   }
}

module.exports = urlCtlr;