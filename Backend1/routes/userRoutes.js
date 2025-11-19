const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const upload = require('../middleware/uploadMiddleware');

router.get('/', userController.getAllUsers);
router.delete('/:id', userController.deleteUser);
router.post('/upload-avatar/:id', upload.single('profileImage'), userController.uploadAvatar);

module.exports = router;