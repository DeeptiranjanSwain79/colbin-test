import { Router } from "express";
import { isAuthenticated } from "../middleware/auth";
import { getMyDetails, updateUserDetails } from "../controllers/user.controller";

const userRouter = Router();

userRouter.route("/me")
    .get(isAuthenticated, getMyDetails)
    .put(isAuthenticated, updateUserDetails);


export default userRouter;