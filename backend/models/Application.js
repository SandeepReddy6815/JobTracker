
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({

    company: {
        type: String,
        required: true,
        trim: true
    },

    position: {
        type: String,
        required: true,
        trim: true
    },

    location: {
        type: String,
        default: "Not specified"
    },

    status: {
        type: String,
        enum: [
            "Applied",
            "Interview",
            "Selected",
            "Rejected"
        ],
        default: "Applied"
    },

    jobDescription: {
        type: String,
        default: ""
    },

    appliedDate: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

const Application = mongoose.model(
    "Application",
    applicationSchema
);

module.exports = Application;
