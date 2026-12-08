import fs from "node:fs";
import path from "node:path";
import mongoose from "mongoose";
import User from "../models/user.model.js";

const envPath = path.resolve(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) {
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;
const name = process.env.ADMIN_NAME || "Portfolio Administrator";
const { default: config } = await import("../../config/config.js");

if (!email || !password) {
  console.error("Set ADMIN_EMAIL and ADMIN_PASSWORD before seeding the admin account.");
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(config.mongoUri);
    const existing = await User.findOne({ email });
    if (existing) {
      existing.role = "admin";
      await existing.save();
      console.log("Existing account was assigned the admin role.");
    } else {
      await new User({ name, email, password, role: "admin" }).save();
      console.log("Admin account created.");
    }
  } catch (error) {
    console.error("Could not create the admin account:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
