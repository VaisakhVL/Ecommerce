let express = require('express');
let app = express();

let mongo = require('./Dbconnection')
app.use(express.static(`${__dirname}/upload`));

let cors = require('cors')
app.use(cors())
let parser = require('body-parser')
app.use(parser.json())
let route = require('./route')
app.use('/',route)


app.listen(5000,function() {console.log("running")
});