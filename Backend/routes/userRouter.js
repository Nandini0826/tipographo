import express from 'express';
import { loginuser, registerUser, getUserdata, updatedetails, deleteProfile, Listusers} from '../controllers/userController.js';
import auth from '../middleware/auth.js'
const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginuser);
userRouter.get('/userdata', auth, getUserdata);
userRouter.post('/updateUser', auth, updatedetails);
userRouter.post('/deleteProfile', auth, deleteProfile);
userRouter.post('/contractors', Listusers);


export default userRouter;
