import jwt from 'jsonwebtoken';
import User from '../models/user.js';
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export const authenticateUser =async (req, res, next) => {
   
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Authorization token missing" });
  }

  const token = authHeader.split(" ")[1];


  try {
    const decoded = jwt.verify(token, JWT_SECRET);
 const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    req.user = {
      userId: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
