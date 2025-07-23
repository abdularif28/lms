import express from "express";
import {
  addCourse,
  educatorDahboardData,
  getEducatorCourses,
  getEnrolledStudentsData,
  updateRoleToEducator,
} from "../controllers/educatorController.js";
import upload from "../configs/multer.js";
import { portectEducator } from "../middlewares/authMiddleware.js";

const educatorRouter = express.Router();

//Add Educator Role
educatorRouter.get("/update-role", updateRoleToEducator);
educatorRouter.post(
  "/add-course",
  upload.single("image"),
  portectEducator,
  addCourse
);
educatorRouter.get("/courses", portectEducator, getEducatorCourses);
educatorRouter.get("/dashboard", portectEducator, educatorDahboardData);
educatorRouter.get(
  "/enrolled-students",
  portectEducator,
  getEnrolledStudentsData
);

export default educatorRouter;
