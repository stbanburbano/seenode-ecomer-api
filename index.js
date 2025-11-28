import express from 'express'
const app = express()
const port = process.env.PORT || 3000;
app.get ('/products', (req, res) => {
    res.json([
        {
            id: "1",
            name:"lapto gaming",
            price: 1000,
            description: "lapto gaming lenovo",
            imageURL: "https://tse2.mm.bing.net/th/id/OIP.bncqRnHLPD32L0Syb4PZsAAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
        }
    ])
})
app.listen(port), () => {
    console.log('server on port ', port)
}