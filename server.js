// import express from "express"
// import mongoose from "mongoose";
// import cors from "cors";
// const app = express()
// const PORT = 4000;


// app.use(express.json())
// app.use(cors())

// // custom middleware
//  const customLoggerMdlware = (req, res, next) =>{
//     console.log("A")
//     console.log(`${req.method} is the method used, Mubasshir ${new Date().toISOString()}`)
//     next()
//  }
// mongoose.connect(process.env.CON_STR, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     }).then(()=>{
//         console.log("✅ MongoDB Connected Successfully");
//     }).catch((err)=>{
//   console.error("❌ MongoDB Connection Failed:", err.message);
//     process.exit(1);
//     })
// // console.log("hellp")
// // app.use(customLoggerMdlware)
// app.get("/",(req, res)=>{
//     res.send("Welcome Sir")
// })
// app.get("/user",(req, res)=>{
//     throw new Error("some thingggg")
//     res.status(200).json({
//         user:"MubAhmed"
//     })
// })
// app.post("/api/users",customLoggerMdlware,(req, res)=>{
//     console.log("B")
//     res.json({"status":"Dome"})
// })
// app.listen(PORT, ()=>{
//     console.log("SRVER is Listening")
// })

// const errorCustomMdlware = (err, req, res, next) =>{
//     console.log("Errr",err)
//     res.status(500).json({message:"Something broke"})
// }
// app.use(errorCustomMdlware)

// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv"; // ✅ Step 1: Import dotenv
// import User from "./models/User.js";

// // ✅ Step 2: Load your .env file before using any environment variables
// dotenv.config({ path: "./config.env" }); // use .env if that’s your file name

// const app = express();
// const PORT = process.env.PORT || 4000;

// // ✅ Step 3: Middleware
// app.use(express.json());
// app.use(cors());

// // ✅ Step 4: Connect to MongoDB
// mongoose
//   .connect(process.env.CON_STR, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log("✅ MongoDB Connected Successfully");
//   })
//   .catch((err) => {
//     console.error("❌ MongoDB Connection Failed:", err.message);
//     process.exit(1);
//   });

// // ✅ Step 5: Custom middleware
// const customLoggerMdlware = (req, res, next) => {
//   console.log(`${req.method} is the method used, Mubasshir ${new Date().toISOString()}`);
//   next();
// };

// // ✅ Step 6: Routes
// app.get("/", (req, res) => {
//   res.send("Welcome Sir");
// });

// app.get("/user", (req, res) => {
//   res.status(200).json({
//     user: "MubAhmed",
//   });
// });

// // app.post("/api/users", customLoggerMdlware, (req, res) => {
// //   console.log("B");
// //   res.json({ status: "Done" });
// // });

// app.post("/api/users", async (req, res) => {
//   try {
//     // Create a new user using data from the request body
//     const { name, email, age } = req.body;

//     const newUser = new User({ name, email, age });
//     await newUser.save(); // Save to MongoDB Atlas

//     res.status(201).json({
//       message: "User created successfully!",
//       user: newUser,
//     });
//   } catch (err) {
//     console.error("Error creating user:", err);
//     res.status(500).json({ message: "Error creating user" });
//   }
// });


// // ✅ Step 7: Error middleware (must be at the end)
// const errorCustomMdlware = (err, req, res, next) => {
//   console.error("Errr:", err);
//   res.status(500).json({ message: "Something broke" });
// };
// app.use(errorCustomMdlware);

// // ✅ Step 8: Start server
// app.listen(PORT, () => {
//   console.log(`✅ Server running on port ${PORT}`);
// });

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config({ path: "./config.env" });
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/users", userRoutes);

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));