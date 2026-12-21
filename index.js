const express = require('express')
const path = require('path')

const app = express()

app.use(express.static(path.join(__dirname, 'public')))

let menu = `
<a href='/'> HOME PAGE</a>
<a href='/about'> about page </a>
`

app.get('/about', (req,res) => {
    res.send(menu +"<h3>welcome to about PAGE</h3>")    
})

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
app.listen(PORT, HOST, () => {
    console.log(`server running on http://${HOST}:${PORT}/`)
})