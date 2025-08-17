import multer from 'multer';
import path from 'path';
import fs from 'fs';
import User from '../models/User.js';

const uploadsDir = process.env.UPLOADS_DIR || 'uploads';
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, `${req.user._id}-${Date.now()}${ext}`);
  }
});
const fileFilter = (req, file, cb) => {
  if (/image\/(png|jpe?g|webp)/.test(file.mimetype)) cb(null, true);
  else cb(new Error('Invalid file type'), false);
};

export const upload = multer({ storage, fileFilter, limits: { fileSize: 3 * 1024 * 1024 } }); // 3MB

export const getProfile = async (req, res) => {
  res.json({ user: req.user });
};

export const updateProfile = async (req, res) => {
  const { name } = req.body;
  const user = await User.findByIdAndUpdate(req.user._id, { name }, { new: true }).select('-password');
  res.json({ user });
};

export const uploadAvatar = async (req, res) => {
  const fileUrl = `/${uploadsDir}/${req.file.filename}`;
  const user = await User.findByIdAndUpdate(req.user._id, { avatarUrl: fileUrl }, { new: true }).select('-password');
  res.json({ user });
};
