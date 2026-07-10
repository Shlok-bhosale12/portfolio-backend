const router = require("express").Router();
const Portfolio = require("../models/Portfolio");
const auth = require("../middleware/authMiddleware");

// CREATE PORTFOLIO
router.post("/", auth, async (req, res) => {
  try {
    const portfolio = new Portfolio({
      userId: req.user.id,
      ...req.body
    });

    await portfolio.save();
    res.status(201).json(portfolio);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// GET PORTFOLIO
router.get("/", auth, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      userId: req.user.id
    });

    res.json(portfolio);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// UPDATE PORTFOLIO
router.put("/:id", auth, async (req, res) => {
  try {
    const updated = await Portfolio.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id
      },
      req.body,
      {
        new: true
      }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Portfolio not found"
      });
    }

    res.json(updated);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

// DELETE PORTFOLIO
router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Portfolio.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Portfolio not found"
      });
    }

    res.json({
      message: "Portfolio deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

module.exports = router;