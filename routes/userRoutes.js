import express from "express";
import { getUsers, createUser,deleteUser, deleteManyUsers, updateUser  } from "../controllers/userController.js";

const router = express.Router();

router.get("/", getUsers);
router.post("/", createUser);
router.delete("/deletemany", deleteManyUsers);
router.delete("/:id", deleteUser); 
router.patch("/:id", updateUser);



export default router;
