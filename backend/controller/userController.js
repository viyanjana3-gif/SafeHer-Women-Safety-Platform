import User from "../model/User.js";

// get all users
export const getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
}

// get one user
export const getUser = async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        res.status(404).json({ "message": "User not found" });
    } else {
        res.status(200).json(user);
    }
}

// add user
export const addUser = async (req, res) => {
    const user = await User.insertOne(req.body);
    res.status(201).json(user);
}

// update user
export const updateUser = async (req, res) => {
    const user = await User.findByIdAndUpdate(req.params.id, req.body);

    if (!user) {
        return res.status(404).json({ "message": "User not found" });
    }

    res.status(201).json(user);
}

// delete user
export const deleteUser = async (req, res) => {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
        return res.status(404).json({ "message": "User not found" });
    }

    res.status(200).json({ "message": "User deleted successfully" });
}