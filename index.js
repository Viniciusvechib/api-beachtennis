const express = require("express")
const cors = require("cors")
const { PRISMA } = require("./src/utils")

const alunoRoutes = require("./src/routes/alunoRoutes");
const turmaRoutes = require("./src/routes/turmaRoutes");
const quadraRoutes = require("./src/routes/quadraRoutes");
const professorRoutes = require("./src/routes/professorRoutes");

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", async(req,res) => {
    res.json("Hello World")
})

app.use("/alunos", alunoRoutes);
app.use("/turmas", turmaRoutes);
app.use("/quadras", quadraRoutes);
app.use("/professores", professorRoutes);




app.listen(8000,() => {console.log("http://localhost:8000");
})