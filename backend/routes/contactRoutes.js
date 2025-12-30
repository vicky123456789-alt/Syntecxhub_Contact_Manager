const express = require("express");
const router = express.Router();

const {
    getContacts,
    createContact,
    updateContact,
    deleteContact
} = require("../controllers/contactController");

// GET & POST
router.route("/")
    .get(getContacts)
    .post(createContact);

// PUT & DELETE
router.route("/:id")
    .put(updateContact)
    .delete(deleteContact);

module.exports = router;
