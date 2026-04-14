const express = require("express");
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./config/db.config");

const app = express();

// Database connection
connectDB();

// Middleware


app.use(cors());
app.use(express.json());

// Routes
// ማሳሰቢያ፡ በ Frontend ሰርቪስህ ላይ የምትጠቀሚውን ስም እዚህ ጋር አረጋግጪ

app.use("/api/kebeles", require("./routes/kebele.route"));
app.use("/api/auth", require("./routes/auth.route"));

// Error handling middleware (optional but good)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({ success: false, error: 'Something broke!' });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`🚀 Server running on port ${port}`));