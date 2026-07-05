import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import loginRoutes from './routes/login.route.js'
import userRoutes from './routes/users.route.js'
import productRoutes from './routes/products.route.js'

dotenv.config()

const PORT = process.env.PORT || 4000;

const app = express()
app.use(express.json())

//futuramente se habilitará el cors para que solo acepte peticiones desde el frontend
/*
app.use(cors({
    origin: process.env.FRONTEND_URL || "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
}))
*/

//endpoint inicial
app.get("/", (req, res) => {
    res.status(200).json({ 
        status: "ok",
        message: "Servidor corriendo correctamente"
     });
})

app.use("/api/products", productRoutes)
app.use("/api/users", userRoutes)
app.use("/api/auth/", loginRoutes)

app.use((req, res) => {
    res.status(404).json({ message: "Ruta no encontrada" })
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto http://localhost:${PORT}`)
})