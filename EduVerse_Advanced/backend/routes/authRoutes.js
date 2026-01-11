
const express = require("express");
const router = express.Router();

router.post("/login",(req,res)=>{
 res.json({token:"dummy-jwt-token",role:"student"});
});

router.post("/register",(req,res)=>{
 res.json({message:"User registered"});
});

module.exports = router;
