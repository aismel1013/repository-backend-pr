const express = require ('express')
const app = express ()
const port = 3000
const cors = require('cors')

app.us(cors())
app.use(express.json())
app.use(express.urlencoded({ extended : true }))

app.listen(port, () => {
    console.log('server is running on http://localhost:${port}')
})