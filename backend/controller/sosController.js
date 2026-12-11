import User from "../model/User.js";
import AuthUser from "../model/AuthUser.js";
import { sendEmergencySMS } from "../utils/smsService.js";

export const prepareSOSAlert = async (req, res) => {
    try {
        const { latitude, longitude } = req.body;

        // Validate location
        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid latitude and longitude are required."
            });
        }

        // Get emergency contacts of logged-in user
        const contacts = await User.find({
            createdBy: req.user.id
        }).select("contactName phone");

        if (contacts.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No emergency contacts found. Please add contacts first."
            });
        }

        const mapLink =
            `https://www.google.com/maps?q=${latitude},${longitude}`;

        return res.status(200).json({
            success: true,
            message: "SOS request prepared successfully.",
            contactCount: contacts.length,
            mapLink
        });

    } catch (error) {
        console.log("SOS Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to prepare emergency alert."
        });
    }
};
export const sendSOSAlert = async (req, res) => {
    try {
        const { latitude, longitude } = req.body;

        // Validate coordinates
        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid location is required."
            });
        }

        // Get logged-in user
        const user = await AuthUser.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        // Get only this user's emergency contacts
        const contacts = await User.find({
            createdBy: req.user.id
        }).select("contactName phone");

        if (contacts.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No emergency contacts found."
            });
        }

        const mapLink =
            `https://www.google.com/maps?q=${latitude},${longitude}`;

        const results = await Promise.allSettled(
            contacts.map(contact =>
                sendEmergencySMS({
                    phone: contact.phone,
                    userName: user.name,
                    mapLink
                })
            )
        );

        const successful = results.filter(
            result => result.status === "fulfilled"
        ).length;

        const failed = results.length - successful;

        return res.status(200).json({
            success: true,
            message: "SOS notification process completed.",
            totalContacts: contacts.length,
            successful,
            failed,
            mapLink
        });

    } catch (error) {
        console.error("SOS notification error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to process SOS notification."
        });
    }
};
