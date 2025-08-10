const express = require("express");
const getUsers=require('../database/queries/getData')
const addUser=require('../database/queries/postData')

const router = express.Router();

router.get("/users", (req, res) => {
  getUsers()
  .then(result=>res.json(result.rows))
  .catch(err=>res.json({error:err.message}))
});

router.post("/create-user", (req, res) => {
  addUser(req.body)
  .then(result=>{
    if(result.rowCount=1) res.status(201).json({message:'user added successfully'})
  })
.catch(err=>res.status(500).json({error:err.message}))
});

module.exports = router;
