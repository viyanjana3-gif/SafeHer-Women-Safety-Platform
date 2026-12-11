const MSG91_API_URL = "https://control.msg91.com/api/v5/flow";

export const sendEmergencySMS = async ({
    phone,
    userName,
    mapLink
}) => {

    const authKey = process.env.MSG91_AUTH_KEY;
    const templateId = process.env.MSG91_TEMPLATE_ID;

    if (!authKey || !templateId) {
        throw new Error("MSG91 configuration is missing.");
    }

    // Normalize Indian mobile numbers
    let mobile = phone.replace(/\D/g, "");

    if (mobile.length === 10) {
        mobile = `91${mobile}`;
    }

    if (mobile.length !== 12 || !mobile.startsWith("91")) {
        throw new Error("Invalid Indian mobile number.");
    }

    const response = await fetch(MSG91_API_URL, {
        method: "POST",
        headers: {
            accept: "application/json",
            authkey: authKey,
            "content-type": "application/json"
        },
        body: JSON.stringify({
            template_id: templateId,
            short_url: "0",
            recipients: [
                {
                    mobiles: mobile,
                    VAR1: userName,
                    VAR2: mapLink
                }
            ]
        })
    });

    const result = await response.json();

    if (!response.ok || result.type !== "success") {
        throw new Error(
            result.message || "SMS sending failed."
        );
    }

    return result;
};