import express from "express";

import {
    getNearbyPlaces
} from "../controller/safetyMapController.js";

const router = express.Router();

// Find nearby hospitals and police stations
router.get("/nearby", getNearbyPlaces);

export default router;