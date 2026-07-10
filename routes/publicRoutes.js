const router = require("express").Router();
const Portfolio = require("../models/Portfolio");
const Skill = require("../models/Skill");

// PUBLIC PROFILE (NO AUTH)
router.get("/:userId", async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.params.userId });
    const skills = await Skill.find({ userId: req.params.userId });

    res.json({ portfolio, skills });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;