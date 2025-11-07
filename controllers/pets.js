const Pet = require("../models/Pet.js")
const express = require("express")
const router = express.Router()

// CREATE ROUTE
router.post("/", async (req, res)=> {
    // res.json({message: 'Create Route'})
    try {
        const createdPet = await Pet.create(req.body)
        res.status(201).json(createdPet)
    } catch (err) {
        res.status(500).json({err: err.message})
    }
})

// INDEX ROUTE
router.get("/", async (req, res)=> {
    try {
        // res.json({mesage: 'Index Route'})
        const allPets = await Pet.find()
        res.status(200).json(allPets)
    } catch (err) {
        res.status(500).json({err: err.message})
    }
})

// SHOW ROUTE
router.get('/:petId', async (req, res) => {
  try {
    const foundPet = await Pet.findById(req.params.petId);
    if (!foundPet) {
      res.status(404);
      throw new Error('Pet not found.');
    }
    res.status(200).json(foundPet);
  } catch (err) {
    // Add error handling code for 404 errors
    if (res.statusCode === 404) {
      res.json({ err: err.message });
    }
  }
});

//DELETE ROUTE
router.delete("/:petId", async (req, res) => {
  try {
    const deletedPet = await Pet.findByIdAndDelete(req.params.petId);

    if (!deletedPet) {
      return res.status(404).json({ message: "Pet not found." });
    }
    res.status(200).json({ message: "Pet deleted successfully.", deletedPet });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// EDIT ROUTE

router.put("/:petId", async (req, res) => {
  // Add a message to test the route
  try {
    const updatedPet = await Pet.findByIdAndUpdate(req.params.petId, req.body, {
      new: true,
    });
    if (!updatedPet) {
      res.status(404);
      throw new Error("Pet not found.");
    }
    res.status(200).json(updatedPet);
  } catch (err) {
    // Add code for errors
    if (res.statusCode === 404) {
      res.json({ err: err.message });
    } else {
      res.status(500).json({ err: err.message });
    }
  }
});






module.exports = router