import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";

// Express ऐप इनिशियलाइज़ करें
const app = express();

// मिडलवेयर सेटअप
app.use(cors());
app.use(express.json());

// .env कॉन्फिगरेशन
dotenv.config();

// पोर्ट और MongoDB URI सेटअप
const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bookstore";

// MongoDB कनेक्शन (बेहतर तरीके से)
const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB से सफलतापूर्वक कनेक्ट हो गया");
  } catch (error) {
    console.error("❌ MongoDB कनेक्शन में त्रुटि:", error.message);
    process.exit(1); // एरर होने पर ऐप बंद करें
  }
};

// रूट्स डेफाइन करें
app.use("/book", bookRoute);
app.use("/user", userRoute);

// सर्वर स्टार्ट करें
const startServer = async () => {
  await connectDB(); // पहले डेटाबेस से कनेक्ट हो
  
  app.listen(PORT, () => {
    console.log(`🚀 सर्वर पोर्ट ${PORT} पर चल रहा है`);
  });
};

startServer();