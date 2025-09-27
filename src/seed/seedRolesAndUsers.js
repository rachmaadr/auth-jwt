import dotenv from "dotenv";
import connectDB from "../config/db.js";
import { Role } from "../models/Role.js";
import { User } from "../models/User.js";

dotenv.config();
const seed = async () => {
    await connectDB();
    const roles = [
        {name: "admin", permissions: ["read", "write", "delete"]},
        {name: "user", permissions: ["read"]}
    ];
    for(const r of roles){
        const exists = await Role.findOne({
            name: r.name
        });
        if(!exists){
            await new Role(r).save();
        }
    }

    const adminRole = await Role.findOne({ name: "admin" });
    const adminExists = await User.findOne({ email: "admin@example.com" });

    if(!adminExists){
        await new User({
            username: "admin",
            name: "Otong",
            email: "admin@example.com",
            password: "admin1234",
            role: adminRole._id
        }).save();
    }
    console.info("Database seeded");
    process.exit(0);
}
seed();