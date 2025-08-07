const ex = require("express")
const mon = require('mongoose')
const Passroutes = require('./routes/pass')
const cors = require('cors')
const app = ex()
app.use(cors())

app.use(ex.urlencoded({ extended: true }));
app.use(ex.json())
app.use('/', Passroutes)

mon.connect("mongodb://localhost:27017/PassOP")
const db = mon.connection
db.on('error',(err)=>{console.error({message:err.message})})
db.once('open',()=>{console.log("Connected to Database")})

app.listen(3000,()=>{
    console.log("Server listning at: http://localhost:3000")
})