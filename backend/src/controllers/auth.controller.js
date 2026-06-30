import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import {generateToken} from '../lib/utils.js'

export const signup = (req, res) => {
  const {fullName,email,password} = req.body;
  try {
    if (password.length < 6) {
      res.status(400).json({message: "Your password must at least 6 character."})
    }
    const user = await User.findOne(email);
    if(user) return res.status(400).json({message: "User with this email already exists."})
    
    const salt = bcrypt.genSalt(10);
    const hashedPass = bcrypt.hash(password, salt);

    const newUser = new User({
      fullName: fullName,
      email: email,
      password: hashedPass,
    })

    if(newUser){
      generateToken(newUser._id, res)
      await newUser.save();

      res.status(201).json({
        _id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        profilePic: newUser.profilePic,
      })
    }
    else{
      res.status(400).json({message: "Invalid user data"})
    }
  } catch (error) {
    res.status(500).json({message: "Internal server error"})
  }
}
export const login = (req, res) => {
  res.send('login route')
}
export const logout = (req, res) => {
  res.send('logout route')
}