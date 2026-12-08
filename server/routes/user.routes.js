import express from "express";
import userCtrl from "../controllers/user.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();
router.route("/api/users").post(userCtrl.create);
router.route("/api/users").get(authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.list);
router.param("userId", userCtrl.userByID);
router.route("/api/users/:userId")
  .get(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.read)
  .put(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.update)
  .delete(authCtrl.requireSignin, authCtrl.hasAuthorization, userCtrl.remove);
router.route("/api/users/:userId/role")
  .put(authCtrl.requireSignin, authCtrl.requireAdmin, userCtrl.updateRole);
export default router;
