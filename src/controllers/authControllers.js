import {User} from "../models/User.js";
import {Role} from "../models/Role.js";
import jwt from "jsonwebtoken";

const generateAccessToken = (user) => {
    return jwt.sign(
        {id: user._id, role: user.role.name},
        process.env.JWT_SECRET,
        {expiresIn: "1h"}
    )
}
const generateRefreshToken = (user) => {
    return jwt.sign(
        {id: user._id},
        process.env.JWT_REFRESH_SECRET,
        {expiresIn: "7D"}
    )
}

const register = async (req, res) => {
    try {
        const {username, name,email, password, roleName} = req.body;
        const role = await Role.findOne({name: roleName});
        if(!role){
            return res.status(400).json({
                success: false,
                message: "Role not found"
            });
        }
        const user = new User({
            username,
            name,
            email,
            password,
            role: role._id
        });
        await user.save();
        res.status(201).json({
            success: true,
            message: "User created successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email}).populate("role");
        if(!user){
            return res.status(404).json({
                success: false,
                message: "Email not found"
            });
        }
        const isValid = await user.verifyPassword(password);
        if(!isValid){
            return res.status(400).json({
                success: false,
                message: "incorrect password"
            });
        }
        user.last_login = new Date();
        
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);
        user.refresh_tokens.push(
            {
                token: refreshToken,
                created_at: new Date(),
            }
        )
        await user.save();

        res.status(201).json({
            success: true,
            message: "Login successfully",
            accessToken,
            refreshToken
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "Refresh token required"
      });
    }

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const user = await User.findById(decoded.id).populate("role");
    if (!user) {
      return res.status(403).json({
        success: false,
        message: "User not found"
      });
    }

    const tokenExists = user.refresh_tokens.some(
      (rt) => rt.token === refreshToken
    );
    if (!tokenExists) {
      return res.status(403).json({
        success: false,
        message: "Refresh token not found or revoked"
      });
    }

    const newAccessToken = generateAccessToken(user);

    res.json({
      success: true,
      accessToken: newAccessToken
    });
  } catch (error) {
    console.error(error);
    res.status(403).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

const logout = async (req, res) => {
    try {
        const {token} = req.body;
        if(!token){
            return res.status(400).json({
                success: false,
                message: "Refresh token required"
            });
        }
        const user = await User.findOne({ "refresh_tokens.token": token });
        if(!user){
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }
        user.refresh_tokens = user.refresh_tokens.filter(
            (rt) => rt.token !== token
        );
        await user.save();
        res.json({
            success: true,
            message: "Logged out successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
export {
    login,
    register,
    refreshToken,
    logout
}