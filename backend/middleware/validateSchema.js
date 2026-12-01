function validateSchema(req, res, next) {

    const { contactName, email, phone, relationship,
            title, description, status, priority } = req.body;

    // Task validation
    if (title !== undefined || description !== undefined) {

        if (
            typeof title !== 'string' ||
            typeof description !== 'string'
        ) {
            return res.status(400).json({
                error: "Invalid data type"
            });
        }

        if (
            title.trim() === "" ||
            description.trim() === ""
        ) {
            return res.status(400).json({
                message: "Invalid Input"
            });
        }

        if (
            status !== undefined &&
            !["Pending", "In Progress", "Completed"].includes(status)
        ) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        if (
            priority !== undefined &&
            !["Low", "Medium", "High"].includes(priority)
        ) {
            return res.status(400).json({
                message: "Invalid priority"
            });
        }

    } else {

        // Emergency Contact validation
        if (
            typeof contactName !== 'string' ||
            typeof email !== 'string' ||
            typeof phone !== 'string' ||
            typeof relationship !== 'string'
        ) {
            return res.status(400).json({
                error: "Invalid data type"
            });
        }

        if (
            contactName.trim() === "" ||
            email.trim() === "" ||
            phone.trim() === "" ||
            relationship.trim() === ""
        ) {
            return res.status(400).json({
                message: "Invalid Input"
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                message: "Invalid email"
            });
        }

        if (!/^\d{10}$/.test(phone)) {
            return res.status(400).json({
                message: "Invalid phone number"
            });
        }

        if (!["Family", "Friend", "Guardian", "Other"].includes(relationship)) {
            return res.status(400).json({
                message: "Invalid relationship"
            });
        }
    }

    next();
}

export default validateSchema;