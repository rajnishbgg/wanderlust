const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const dotenv = require("dotenv");
dotenv.config();


// const MONGO_URL = process.env.ATLASDB_URL || "mongodb://localhost:27017/wanderlust";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.ATLASDB_URL || "mongodb://127.0. 0.1:27017/wanderlust", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB is connected");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}


// const initDB = async () => {
//   await Listing.deleteMany({});
//   initData.data = initData.data.map((obj)=>({...obj,
//     owner: "681466bb4fd59bad4a4db7fd"
//   }));
  
//   await Listing.insertMany(initData.data);
//   console.log("data was initialized");
// };
//   if (process.env.INIT_DB === "true") {
//     await initDB();
//   }

module.exports = connectDB;
