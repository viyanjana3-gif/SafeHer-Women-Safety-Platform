import Message from "../model/Message.js";
import logger from "../utils/logger.js";

// Get chat messages
export const getMessages = async (req, res) => {

    try {

        const messages = await Message.find()
            .populate("sender", "name role")
            .sort({ createdAt: -1 })
            .limit(50);

        res.status(200).json({
            success: true,
            count: messages.length,
            messages: messages.reverse()
        });

    } catch (error) {

        logger.error({
            event: "FETCH_MESSAGES_FAILED",
            userId: req.user.id,
            error: error.message
        });

        res.status(500).json({
            success: false,
            message: "Failed to fetch messages"
        });
    }
};


// Send chat message
export const sendMessage = async (req, res) => {

    try {

        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message cannot be empty"
            });
        }

        // Save message in MongoDB
        const newMessage = await Message.create({
            sender: req.user.id,
            message: message.trim()
        });

        // Get sender details
        const savedMessage = await newMessage.populate(
            "sender",
            "name role"
        );

        // Get Socket.IO instance
        const io = req.app.get("io");

        // Broadcast message to connected users
        if (io) {
            io.emit("newMessage", savedMessage);
        }

        // Winston audit log
        logger.info({
            event: "CHAT_MESSAGE_SENT",
            userId: req.user.id,
            messageId: newMessage._id
        });

        res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: savedMessage
        });

    } catch (error) {

        logger.error({
            event: "SEND_MESSAGE_FAILED",
            userId: req.user.id,
            error: error.message
        });

        res.status(500).json({
            success: false,
            message: "Failed to send message"
        });
    }
};