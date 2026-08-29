const express = require("express");
const router = express.Router();
const Company = require("../models/Company");

router.get("/", async (req, res) => {
  try {
    const { companyName, industry, country } = req.query;

    let filter = {};

    if (companyName) {
      filter.companyName = companyName;
    }

    if (industry) {
      filter.industry = industry;
    }

    if (country) {
      filter.country = country;
    }

    const companies = await Company.find(filter);

    res.json(companies);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;