const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
name:String,
description:String,
status:String
});

module.exports = mongoose.model("Project",ProjectSchema);