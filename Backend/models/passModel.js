const mon = require('mongoose')

const passSchema = new mon.Schema({
    site: {
        type: String,
        required:true
    },
    sitename: {
       type: String,
       required: true
    },
    username: {
        type: String,
        require: true,
    },
    pass: {
        type: String,
        required: true,
    }
})

module.exports = mon.model('passwords', passSchema)