import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import generateToken from '../lib/utils.js'

export const signup = async (req, res) => {
  const {fullName,email,password} = req.body;
  try {
    //edge cases checking
    if(!fullName || !password || !email){
      res.status(400).json({message: "you have to fill the required fields."})
    }
    if (password.length < 6) {
      res.status(400).json({message: "Your password must at least 6 character."})
    }
    //to check is the email already there in db
    const user = await User.findOne({email});
    if(user) return res.status(400).json({message: "User with this email already exists."})
    
    //hashing the password
    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(password, salt);

    //creation of new user
    const newUser = new User({
      fullName: fullName,
      email: email,
      password: hashedPass,
    })

    //generating token and response json
    if(newUser){
      generateToken(newUser._id, res) //generating token for user id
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
export const login = async (req, res) => {
  const {email,password} = req.body
  try {
    const user = await User.findOne({email})

    if(!user){
      return res.status(400).json({
        message: "Invalid Credential"
      })
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if(!isPasswordCorrect){
      return res.status(400).json({message: "Invalid credentials"});     
    }
    generateToken(user._id, res);
    res.status(200).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePic: user.profilePic,
    })
  } catch (error) {
    console.log("error in login controller", error.message);
    res.status(500).json({message:"Internal Server Error"});
  }
}
export const logout = (req, res) => {
  try {
    res.cookie("jwt", "", {maxAge: 0})
    res.status(200).json({message: "Logout succesful"})
  } catch (error) {
    console.log("error in logout controller", error.message);
    res.status(500).json({message:"Internal Server Error"});
  }
}

export const updateProfile = async (req,res)=>{
  
}