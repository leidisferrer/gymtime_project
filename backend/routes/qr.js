const express = require("express");
const QRCode = require("qrcode");

const router = express.Router();

router.get("/:id", async (req, res) => {

  try {

    const qr = await QRCode.toDataURL(
      `gymtime-user-${req.params.id}`
    );

    res.json({ qr });

  } catch (error) {

    res.status(500).json(error);

  }

});

module.exports = router;