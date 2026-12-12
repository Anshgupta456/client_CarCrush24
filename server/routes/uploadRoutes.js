import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { verifyAdminToken } from '../middleware/auth.js';

let cachedCloudinary = null;

async function getCloudinary() {
  if (process.env.CLOUDINARY_URL) {
    // Strip accidental surrounding quotes or duplicated "CLOUDINARY_URL=" prefix
    process.env.CLOUDINARY_URL = process.env.CLOUDINARY_URL
      .trim()
      .replace(/^CLOUDINARY_URL=/i, '')
      .replace(/^["']|["']$/g, '');
  }
  if (!cachedCloudinary) {
    const mod = await import('cloudinary');
    cachedCloudinary = mod.v2;
  }
  return cachedCloudinary;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Legacy local directory kept read-only for serving any previously uploaded files
export const uploadDir = path.resolve(__dirname, '../../client/public/uploads');

// Store uploaded files in memory briefly and stream directly to Cloudinary (no EC2 disk writes)
const storage = multer.memoryStorage();

// File filter for image types only
const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|webp|gif|svg/;
  const extname = allowed.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowed.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (JPG, PNG, WebP, GIF, SVG) are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

async function ensureCloudinaryConfigured() {
  const cloudinary = await getCloudinary();

  if (process.env.CLOUDINARY_URL) {
    cloudinary.config({ secure: true });
    return cloudinary;
  }

  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return null;
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
  return cloudinary;
}

function buildPublicId(originalname) {
  const ext = path.extname(originalname);
  const cleanBase = path
    .basename(originalname, ext)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
    .slice(0, 30);
  return `${cleanBase || 'upload'}-${Date.now()}-${Math.round(Math.random() * 1e4)}`;
}

function uploadBufferToCloudinary(cloudinary, file) {
  return new Promise((resolve, reject) => {
    const folder = process.env.CLOUDINARY_FOLDER || 'carcrush24/blogs';
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: buildPublicId(file.originalname),
        resource_type: 'image',
      },
      (error, result) => {
        if (error || !result) {
          return reject(error || new Error('Cloudinary upload returned no result.'));
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          filename: result.public_id,
          originalName: file.originalname,
          size: file.size,
        });
      }
    );
    stream.end(file.buffer);
  });
}

const router = express.Router();

// Single file upload (e.g. blog thumbnail) -> Cloudinary
router.post('/single', verifyAdminToken, upload.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No image file uploaded.' });
  }

  let cloudinary;
  try {
    cloudinary = await ensureCloudinaryConfigured();
  } catch (cfgErr) {
    return res.status(500).json({
      success: false,
      error: cfgErr.message || 'Invalid Cloudinary configuration.',
    });
  }

  if (!cloudinary) {
    return res.status(500).json({
      success: false,
      error:
        'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET (or CLOUDINARY_URL) in server/.env.',
    });
  }

  try {
    const uploaded = await uploadBufferToCloudinary(cloudinary, req.file);
    return res.status(200).json({
      success: true,
      url: uploaded.url,
      publicId: uploaded.publicId,
      filename: uploaded.filename,
      originalName: uploaded.originalName,
      size: uploaded.size,
    });
  } catch (err) {
    console.error('[Cloudinary Upload Error - Single]:', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to upload image to Cloudinary.',
    });
  }
});

// Multiple files upload (e.g. blog gallery) -> Cloudinary
router.post('/multiple', verifyAdminToken, upload.array('images', 10), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, error: 'No image files uploaded.' });
  }

  let cloudinary;
  try {
    cloudinary = await ensureCloudinaryConfigured();
  } catch (cfgErr) {
    return res.status(500).json({
      success: false,
      error: cfgErr.message || 'Invalid Cloudinary configuration.',
    });
  }

  if (!cloudinary) {
    return res.status(500).json({
      success: false,
      error:
        'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET (or CLOUDINARY_URL) in server/.env.',
    });
  }

  try {
    const uploadedFiles = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(cloudinary, file))
    );
    return res.status(200).json({
      success: true,
      count: uploadedFiles.length,
      files: uploadedFiles,
    });
  } catch (err) {
    console.error('[Cloudinary Upload Error - Multiple]:', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'Failed to upload gallery images to Cloudinary.',
    });
  }
});

export default router;
