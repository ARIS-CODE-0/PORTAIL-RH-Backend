const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok"
    })
})

app.listen(port, () => {
  console.log(`le serveur est lancé à l'adresse http://localhost:${port}`);
});