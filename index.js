// import express from 'express'
// import mongoose from 'mongoose'
// import User from './models/User.js';
// const app= express();

// app.use(express.json())

// const connectDb = async ()=>{
//     try{
//         await mongoose.connect("mongodb+srv://kabhishek96960_db_user:J5amzVcgg16iDfmo@abhishek-cluster.78wx0mh.mongodb.net/?retryWrites=true&w=majority&appName=Abhishek-Cluster")
//         console.log("🚀 database connect successfully")
//     }
//     catch(error){
//         console.error("❌ connection failed",error)
//     }
// }
// connectDb();

// app.post("/signup", async (req,res)=>{
//     try {
//         const {name , email ,password} = req.body;
//         console.log("Data Received:", name, email, password);
//         const existingUser = await User.findOne({email});
//         if(existingUser){
//             return res.status(400).json({message:"User already exists"})
//         }
//         // Create a new user 
//         const newuser = new User({name,email,password});
//         await newuser.save();

//         res.status(201).json({message:"User created Successfully"})
//     } catch (error) {
//         console.error("Error during signup:",error)
//         res.status(500).json({message:"Internal Server Error"})
//     }
// })

// app.post("/login",async (req, res)=>{
//     try{
//         const {email, password}= req.body;
//         const user = await User.findOne({email, password});
//         if(!user){
//             return res.status(500).json({message:"User nhi mila"});
//         }
//         res.status(200).json({message:"Login Successfully",user})
//     }catch(error){

//         console.error("Error during Login:", error)
//         res.status(500).json({message:"Internal Server Error"})
//     }
// })

// app.listen(5000,()=>{
//     console.log("server is running on 5000 port");
// })

// 





// import express from 'express'
// import mongoose from 'mongoose'
// import User from './models/User.js'
// import bcrypt from 'bcrypt'
// import jwt from "jsonwebtoken"
// const app = express();

// app.use(express.json())

// const connectDb = async()=>{
//     try{
//         await mongoose.connect("mongodb+srv://kabhishek96960_db_user:J5amzVcgg16iDfmo@abhishek-cluster.78wx0mh.mongodb.net/?retryWrites=true&w=majority&appName=Abhishek-Cluster")
//         console.log("database connected succesfully")
//     }
//     catch(error){
//         console.log("connection failed",error)
//     }
// }

// connectDb();

// app.post("/signup",async(req,res)=>{
//     try{
//         const{name,email,password}=req.body;
//         console.log("Data Received:", name,email,password);
//         const existingUser = await User.findOne({email});
//         if(existingUser){
//             return res.status(400).json({message:"user already exist"})
//         }

//         const salt = await bcrypt.genSalt(10);
//         const hashedPassword = await bcrypt.hash(password,salt);

//         //create newuser
//         const newuser = new User({name,email,password:hashedPassword});
//         await newuser.save();
//         res.status(201).json({message:"User created successfully"})
//     }
//     catch(error){
//         console.error("error during signup:",error)
//         res.status(500).json({message:"Internal server error"})
//     }
// })
// app.post("/login",async(req,res)=>{
//     try{
//         const {email,password}=req.body;
//         const user = await User.findOne({email});
//         if(!user){
//             return res.status(200).json({message:"User not found"});
//         }
        
//         const isPasswordValid = await bcrypt.compare(password,user.password);
//         if(!isPasswordValid){
//             return res.status(400).json({message:"Invalid credentials"})
//         }
        
//         const token = jwt.sign({id:user._id,email:user.email},"Khy0POz9KV5uk3zImnL/Pe2YVWaTkvJuLzWJ5Va08P2zyd2sXPin461DoTgTLpZG",{expiresIn:"1h"})

//         res.status(200).json({message:"Login Successfully",user,token})
//     }
//     catch(error){
//         console.error("error during login:", error)
//         res.status(500).json({message:"Internal server error"})
//     }
// })
//  app.listen(5000,()=>{
//     console.log("server is running on 5000 port");
//  })






// Auth system setup----JWT/Bcrypt 


// import express from 'express'
// import mongoose from 'mongoose'
// import User from './models/User.js'
// import bcrypt from 'bcrypt'
// import jwt from 'jsonwebtoken'
// const app= express();

// app.use(express.json())

// const connectDb= async()=>{
//     try{
//         await mongoose.connect("mongodb+srv://kabhishek96960_db_user:J5amzVcgg16iDfmo@abhishek-cluster.78wx0mh.mongodb.net/?retryWrites=true&w=majority&appName=Abhishek-Cluster")
//     }
//     catch(error){
//         connect.log("connection failed",error)
//     }
// }

// connectDb();

// app.post("/signup",async(req,res)=>{
//     try{
// const{name,email,password}=req.body;
// const existingUser=await User.findOne({email});
// if(existingUser){
//     return res.status(400).json({message:"user already exist"})
// }
// const salt=await bcrypt.genSalt(10);
// const hashedPassword=await bcrypt.hash(password,salt);



// //create newuser
// const newuser=new User({name,email,password:hashedPassword});
// await newuser.save();
// res.status(201).json({message:"User created successfully"})
// }
// catch(error){
//     console.error("error during signup:",error)
//     res.status(500).json({message:"User created successfully"})
// }
// }
// )

// app.post("/login", async(req,res)=>{
// try{
//     const {email,password}=req.body;
//     const user=await User.findOne({email});
//   if(!user){
//     return res.status(200).json({message:"User not found"});
//   }
// const isPasswordValid=await bcrypt.compare(password,user.password);
// if(!isPasswordValid){
//     return res.status(400).json({message:"invalid credentials"})
// }
// const token=jwt.sign({id:user._id,email:user.email},"dec19444c8a979e756cfdab58d34b86f",{expiresIn:"1h"})
// res.status(200).json({message:"Login Successfully",user,token})
// }
// catch(error){
//     console.error("error during login:",error)
//     res.status(500).json({message:"Internal server error"})
// }
// })
// app.listen(5000,()=>{
//     console.log("server is ruunig on 5000 port");
// })





// CRUD operation



import express from 'express'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Todo from './models/Todo.js'
const app= express();

app.use(express.json())
const connectDb= async()=>{
    try{
        await mongoose.connect("mongodb+srv://kabhishek96960_db_user:J5amzVcgg16iDfmo@abhishek-cluster.78wx0mh.mongodb.net/?retryWrites=true&w=majority&appName=Abhishek-Cluster")
    }
    catch(error){
        connect.log("connection failed",error)
    }
}

connectDb();
app.post("/add" , async(req,res)=>{
    try{
        const{title,description}=req.body;
        if(!title || !description){
        
        return res.status(500).json({message:"title/desc is not found"})
}
        const newTodo=new Todo({title, description})  
        if(!newTodo){
            return res.status(500).json({message:"error in creating todo"})
        }
        await newTodo.save();
        return res.status(201).json({message:"created successfully",newTodo})
    }

    catch(error){
        res.status(500).json({error:error.message})
    }
})

app.get("/", async(req,res)=>{
    const todos=await Todo.find()
    res.status(201).json({message:"kuch bhi", todos})
})

app.put("/:id", async(req,res)=>{
   
    
    const {id}=req.params
    const updateTodo= await Todo.findByIdAndUpdate(id, req.body,{new:true})
    res.status(201).json({message:"Updated successfully", updateTodo})
})

app.delete("/:id",async(req,res)=>{
    await Todo.findByIdAndDelete(req.params.id)
    res.status(201).json({message:"Deleted successfully"})
})

app.listen(5000,()=>{
    console.log("server is ruunig on 5000 port");
})










