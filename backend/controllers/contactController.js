const Contact = require("../models/contact");

// @desc    Get all contacts
// @route   GET /api/contacts
const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a contact
// @route   POST /api/contacts
const createContact = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const contact = await Contact.create({
            name,
            email,
            phone
        });

        res.status(201).json(contact);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// @desc    Update a contact
// @route   PUT /api/contacts/:id
const updateContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        const updatedContact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedContact);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({ message: "Contact not found" });
        }

        await contact.deleteOne();

        res.status(200).json({ message: "Contact deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



module.exports = {
    getContacts,
    createContact,
    updateContact,
    deleteContact

};
