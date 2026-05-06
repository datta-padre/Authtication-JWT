import {Router} from "express";
import * as authController from "../controllers/auth.controller.js";

const authRouter = Router();


/**
 * @route POST /auth/register
 * @desc Register a new user
 * @access Public
 */

authRouter.post("/register",authController.register);


/**
 * @route POST /auth/login
 * @desc Login a user and return a JWT token
 * @access Public
 */

authRouter.post("/login",authController.login);

/**
 * @route GET /auth/get-me
 * @desc Get the current logged-in user
 * @access Private
 */

authRouter.get("/get-me",authController.getMe);

/**
 * @route GET /auth/refresh-token
 * @desc Refresh the access token using the refresh token
 * @access Private
 */

authRouter.get("/refresh-token",authController.refreshToken);

/**
 * @route GET /auth/logout
 * @desc Logout a user and revoke the refresh token
 * @access Private
 */

authRouter.get("/logout",authController.logout);

/**
 * @route GET /auth/logout-all
 * @desc Logout a user from all devices and revoke all refresh tokens
 * @access Private
 */
authRouter.get("/logout-all",authController.logoutAll);

/** 
 * @route POST /auth/verify-otp
 * @desc Verify the OTP for email verification
 * @access Public
 */

authRouter.post("/verify-otp",authController.verifyOTP);

export default authRouter;