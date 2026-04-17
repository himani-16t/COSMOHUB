const express = require("express");
const router = express.Router();

const Project = require("../models/project.js");
const auth = require("../middleware/auth");

router.post("/", auth, async(req,res)=>{
  const p = new Project(req.body);
  await p.save();
  res.json(p);
});

router.get("/", auth, async(req,res)=>{
  const data = await Project.find();
  res.json(data);
});

router.delete("/:id", auth, async(req,res)=>{
  await Project.findByIdAndDelete(req.params.id);
  res.json({msg:"Deleted"});
});

module.exports = router;