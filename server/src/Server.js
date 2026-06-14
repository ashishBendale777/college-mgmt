import express from "express";
import cors from "cors";
import collegeRoutes from "./routes/collegeRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import bodyParser from "body-parser";

const Server = express();

Server.use(cors());
// Server.use(express.json());
Server.use(bodyParser.json())

Server.get("/", (req, res) => {
  res.send("College Admission Server Running");
});

//http://localhost:5000/api/department/
Server.use("/api/colleges", collegeRoutes);
Server.use("/api/departments", departmentRoutes);
Server.use("/api/courses", courseRoutes);

Server.listen(5000, () => {
  console.log("Server Started on port 5000");
});
