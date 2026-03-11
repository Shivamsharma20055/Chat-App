import Router from 'express';
import multer from "multer";
import { registerUser,loginUser, logoutUser } from '../controllers/user.controller.js';
import { verifyUser } from '../middlewares/auth.middlewares.js';
import {upload} from '../middlewares/multer.middlewares.js'
const router=Router();
console.log("in userroute");
router.route("/register").
post(
    upload.fields(
        [
            {
                name:"profilepic",
                maxCount:1,
            }
        ]
    ),
    registerUser
)
router.post("/login", upload.none(), loginUser);
router.route("/logout").post(verifyUser,logoutUser);

export default router;