import express from "express"

const app = express();
const port = process.env.PORT ||  3000;

app.listen( port, ( request, response ) => {
  console.log( "loading on ${port}" )
})
