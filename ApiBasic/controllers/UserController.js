const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.signup = async(req,res)=>{
  try{
    const{name,email,password} = req.body;

    const UserExist = await User.findOne({email});
    if(UserExist){
      return res.status(400).json({msg:"User already exists"});
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = new User({
      name,
      email,
      password:hashedPassword
    });

    await newUser.save();
    res.status(201).json({
      msg:"Signup successful",
      user:newUser
    });

  }catch(err){
    res.status(500).json({error:err.message});
  }
};