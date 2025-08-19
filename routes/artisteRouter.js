const express = require("express")
const { createArtiste, getAllArtiste, getOneArtiste, updateArtiste, deleteArtiste } = require("../controllers/artisteControllers")

const router = express.Router()

router.post("/artiste", createArtiste)
router.get("/artiste", getAllArtiste)
router.get("/artiste/:id", getOneArtiste)
router.patch("/artiste/:id", updateArtiste)
router.delete("/artiste/:id", deleteArtiste)

module.exports = router