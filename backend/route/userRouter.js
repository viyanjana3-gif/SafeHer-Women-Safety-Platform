import express from 'express';

import {
    getUsers,
    addUser,
    getUser,
    updateUser,
    deleteUser
} from "../controller/userController.js";

import validateSchema from "../middleware/validateSchema.js";

const router = express.Router();

router.get('/', getUsers);
router.post('/', validateSchema, addUser);
router.get('/:id', getUser);
router.put('/:id', validateSchema, updateUser);
router.delete('/:id', deleteUser);

export default router;