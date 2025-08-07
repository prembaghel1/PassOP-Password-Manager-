const ex = require('express')
const passModel = require("../models/passModel")
const _ = require('lodash');
const router = ex.Router()

//get all docs
router.get('/',async(req,res)=>{
    const pass = await passModel.find({})
    res.status(200).json(pass)
})

// ADD new pass
router.post('/', async (req, res) => {
    const pass = new passModel(req.body)
    await pass.save()
    console.log("This data is saved",pass)
})

//delete a pass 
router.delete('/:id',async (req,res)=>{
    const pass = await passModel.findByIdAndDelete(req.params.id)
    console.log("This doc is delted", pass)
})

//edit a pass 
router.patch('/:id',async (req,res)=>{
    const id = req.params.id
    const body = _.pick(req.body,["site","sitename","username","pass"])
    const pass = await passModel.findByIdAndUpdate(id,{$set:body})
    console.log(pass)
})

module.exports = router