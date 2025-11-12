const express = require('express');
const sequelize = require('./database/config');
const usuarioRouter = require('./router/usuarioRouter')
const cors = require('cors')


const PORT = process.env.PORT || 3000;

const app = express()

app.use(express.json())

app.use(cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
}))

app.use('/usuarios', usuarioRouter)


app.get('/', (req, res) => {
    res.send('Servidor funcinando')
})

app.listen(PORT, () => {
  console.log(`SERVER RUNNING ON PORT ${PORT}`);
});