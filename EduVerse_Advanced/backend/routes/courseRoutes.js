
const express = require("express");
const router = express.Router();

router.get("/",(req,res)=>{
 res.json([{title:"MERN Stack",price:999},{title:"React Advanced",price:799}]);
});

router.post("/enroll",(req,res)=>{
 res.json({message:"Dummy payment success"});
});

module.exports = router;
