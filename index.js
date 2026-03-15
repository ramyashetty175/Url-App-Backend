const express = require('express');
const app = express();
app.use(express.json());
const port = 3000;

const urlCtlr = require('./app/controllers/url-controller');

const configureDB = require('./config/db'); 
configureDB();

app.post('/api/shorten', urlCtlr.create)
app.get('/api/:shortCode', urlCtlr.show);
app.get('/api/stats/:shortCode', urlCtlr.find);
app.delete('/api/:shortCode', urlCtlr.remove);

app.listen(port,() => {
   console.log("express is running on port "+port);
})
