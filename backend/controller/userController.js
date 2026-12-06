import User from "../model/User.js";

// get all emergency contacts
export const getUsers = async (req, res) => {
    try {
        const users = req.user.role === "admin"
            ? await User.find()
            : await User.find({ createdBy: req.user.id });

        res.status(200).json(users);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// get one emergency contact
export const getUser = async (req, res) => {
    try {
        const user = req.user.role === "admin"
            ? await User.findById(req.params.id)
            : await User.findOne({
                _id: req.params.id,
                createdBy: req.user.id
            });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// add emergency contact
export const addUser = async (req, res) => {
    try {
        const user = await User.create({
            ...req.body,
            createdBy: req.user.id
        });

        res.status(201).json(user);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// update emergency contact
export const updateUser = async (req, res) => {
    try {
        const user = req.user.role === "admin"
            ? await User.findByIdAndUpdate(
                req.params.id,
                { $set: {
                    contactName: req.body.contactName,
                    email: req.body.email,
                    phone: req.body.phone,
                    relationship: req.body.relationship
                }},
                { new: true, runValidators: true }
            )
            : await User.findOneAndUpdate(
                {
                    _id: req.params.id,
                    createdBy: req.user.id
                },
                { $set: {
                    contactName: req.body.contactName,
                    email: req.body.email,
                    phone: req.body.phone,
                    relationship: req.body.relationship
                }},
                { new: true, runValidators: true }
            );

        if (!user) {
            return res.status(404).json({
                message: "Emergency contact not found"
            });
        }

        res.status(200).json(user);

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// delete emergency contact
export const deleteUser = async (req, res) => {
    try {
        const user = req.user.role === "admin"
            ? await User.findByIdAndDelete(req.params.id)
            : await User.findOneAndDelete({
                _id: req.params.id,
                createdBy: req.user.id
            });

        if (!user) {
            return res.status(404).json({
                message: "Emergency contact not found"
            });
        }

        res.status(200).json({
            message: "Emergency contact deleted successfully"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};