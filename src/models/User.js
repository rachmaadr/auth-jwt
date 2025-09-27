import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
    username: {type:String, required: true, unique: true},
    email: {type: String, required: true, unique: true},
    password:{type:String, required:true},
    name: {type: String, required: true},
    role: {type: mongoose.Schema.Types.ObjectId, ref:"Role"},
    is_active: {type: Boolean, default: true},
    email_verified: {type:Boolean, default: false},
    last_login: {type:Date},
    refresh_tokens: [{token: String, created_at: Date}]
}, {timestamps: true});

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();
    try {
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);
        next();
    } catch (error) {
        next(error);
    }
});
userSchema.methods.verifyPassword = async function(plainPassword){
    return bcrypt.compare(plainPassword, this.password);
}

export const User = mongoose.model("User", userSchema);