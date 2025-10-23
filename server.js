const express = require("express");
const todoRoutes = require("./routes/todo.routes");

const app = express();

app.use(express.json());

// Route'lar
app.use("/api/todos", todoRoutes);

const PORT = 4000;
app.listen(PORT, () => console.log(` Server ${PORT}-portda ishlayapti`));
