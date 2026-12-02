import path from 'path';
import multer from 'multer';

// Store uploaded images in memory
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowed = ['.jpeg', '.png', '.jpg'];

    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
        cb(null, true);
    } else {
        cb(new Error("Invalid file type"), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
});

export default upload;