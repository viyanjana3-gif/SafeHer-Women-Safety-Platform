const getNearbyPlaces = async (latitude, longitude) => {
    try {
        const response = await fetch(
            `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/safety-map/nearby?lat=${latitude}&lon=${longitude}&radius=15000`,
            {
                credentials: "include"
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Unable to retrieve nearby places."
            );
        }

        setNearbyPlaces(result.data || []);
        setPlaceError("");

        console.log("Nearby places loaded:", result.data);

    } catch (error) {
        console.error("Nearby places error:", error);

        setNearbyPlaces([]);
        setPlaceError(
            error.message || "Unable to load nearby places."
        );
    }
};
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
                message: "Invalid location coordinates."
            });
        }

        // Validate radius
        if (
            !Number.isFinite(radius) ||
            radius < 100 ||
            radius > 20000
        ) {
            return res.status(400).json({
                success: false,
                message: "Radius must be between 100 and 20000 meters."
            });
        }

        const params = new URLSearchParams({
            categories:
                "healthcare.hospital,healthcare.clinic_or_praxis,service.police",

            filter:
                `circle:${longitude},${latitude},${radius}`,

            bias:
                `proximity:${longitude},${latitude}`,

            limit: "100",
            lang: "en",
            apiKey
        });

        const apiUrl =
            `https://api.geoapify.com/v2/places?${params}`;

        console.log("Fetching nearby places from Geoapify...");
        console.log(`Search radius: ${radius / 1000} km`);

        const response = await fetch(apiUrl);

        const responseText = await response.text();

        if (!response.ok) {
            console.error("Geoapify API error:", responseText);

            return res.status(502).json({
                success: false,
                message: "Unable to retrieve nearby places."
            });
        }

        const result = JSON.parse(responseText);

        if (!Array.isArray(result.features)) {
            throw new Error("Invalid Geoapify response.");
        }

        const places = result.features
            .map((feature) => {
                const properties = feature.properties || {};

                const categories = properties.categories || [];

                let type = null;

                if (
                    categories.some(category =>
                        category.startsWith("healthcare.hospital") ||
                        category.startsWith("healthcare.clinic_or_praxis")
                    )
                ) {
                    type = "hospital";
                }

                if (
                    categories.some(category =>
                        category.startsWith("service.police")
                    )
                ) {
                    type = "police";
                }

                if (!type) {
                    return null;
                }

                const coordinates =
                    feature.geometry?.coordinates;

                const lat =
                    properties.lat ?? coordinates?.[1];

                const lon =
                    properties.lon ?? coordinates?.[0];

                if (
                    !Number.isFinite(lat) ||
                    !Number.isFinite(lon)
                ) {
                    return null;
                }

                return {
                    id: properties.place_id,
                    name:
                        properties.name ||
                        (type === "hospital"
                            ? "Healthcare Facility"
                            : "Police Station"),

                    type,
                    lat,
                    lon,

                    address:
                        properties.formatted ||
                        properties.address_line1 ||
                        "",

                    distance: properties.distance || null
                };
            })
            .filter(Boolean);

        console.log(
            "Nearby places loaded:",
            places.length
        );

        console.log(
            "Hospitals and clinics:",
            places.filter(place => place.type === "hospital").length
        );

        console.log(
            "Police stations:",
            places.filter(place => place.type === "police").length
        );

        return res.status(200).json({
            success: true,
            count: places.length,
            data: places
        });

    } catch (error) {
        console.error("Safety Map Error:", error.message);
        next(error);
    }
};