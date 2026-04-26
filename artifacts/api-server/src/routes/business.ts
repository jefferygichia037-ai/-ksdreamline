import { Router, type IRouter } from "express";
import { BUSINESS, DELIVERY_ZONES } from "../lib/business";
import { MPESA_CONFIG, isMpesaConfigured } from "../lib/mpesa";

const router: IRouter = Router();

router.get("/business", (_req, res) => {
  res.json({
    business: BUSINESS,
    deliveryZones: DELIVERY_ZONES,
    mpesa: {
      configured: isMpesaConfigured(),
      shortcode: MPESA_CONFIG.shortcode,
      accountNumber: MPESA_CONFIG.accountNumber,
      env: MPESA_CONFIG.env,
    },
  });
});

router.get("/delivery-zones", (_req, res) => {
  res.json({ zones: DELIVERY_ZONES });
});

export default router;
