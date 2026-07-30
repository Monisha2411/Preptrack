const prisma = require("../config/prisma");

// Add DSA Problem
const addProblem = async (req, res) => {
  try {
    const { title, platform, difficulty, topic } = req.body;

    const problem = await prisma.dsaProblem.create({
      data: {
        title,
        platform,
        difficulty,
        topic,
      },
    });

    res.status(201).json({
      message: "Problem Added Successfully",
      problem,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Problems
const getProblems = async (req, res) => {
  try {
    const problems = await prisma.dsaProblem.findMany({
      orderBy: {
        solvedAt: "desc",
      },
    });

    res.json(problems);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete DSA Problem
const deleteProblem = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.dsaProblem.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Problem Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update DSA Problem
const updateProblem = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, platform, difficulty, topic } = req.body;

    const updatedProblem = await prisma.dsaProblem.update({
      where: {
        id,
      },
      data: {
        title,
        platform,
        difficulty,
        topic,
      },
    });

    res.json({
      message: "Problem Updated Successfully",
      updatedProblem,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addProblem,
  getProblems,
  deleteProblem,
  updateProblem,
};