import app from "./app.js";
import { connectToDatabase } from "./db/connection.js";

//connections and listeners
const PORT = process.env.PORT || 3000; 
connectToDatabase()
    .then(() => {
        app.listen(PORT, () => console.log("server is running on port 3000 😊"));
    })
    .catch((err) => console.log(err));