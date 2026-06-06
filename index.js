require('dotenv').config() ;  
const express = require('express');

 

const app = express();

const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) =>{
    res.send('This is the about page'); 
})
 
app.get('/login', (req, res) =>{
    res.send('<h1>hey there, welcome to the login page</h1>');
})

app.listen(process.env.PORT, () => {
  console.log(`app is listening on port ${port}`);
}); 