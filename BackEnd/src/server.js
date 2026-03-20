import express from 'express'
import router from './routes/index.route.js'
import { connectDB } from './config/db.js'
import dotenv from 'dotenv'


dotenv.config()

const port = process.env.PORT

const app = express()

app.use(express.json())
app.use('/api', router)

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
  })
})




