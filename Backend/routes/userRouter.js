import express from 'express';
import { loginuser, registerUser, getUserdata, updatedetails, deleteProfile, Listusers } from '../controllers/userController.js';
import upload from "../middleware/multer.js";
import auth from '../middleware/auth.js'
const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginuser);
userRouter.get('/userdata', auth, getUserdata);
userRouter.post('/updateUser', auth, upload.fields([{name:'image', maxCount:1}]), updatedetails);
userRouter.post('/deleteProfile', auth, deleteProfile);
userRouter.get('/contractors', Listusers);


export default userRouter;
