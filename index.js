import express from "express";

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.use(express.urlencoded({ extended: true }))

const todoArr = [];

app.get("/", (req, res) => {
    return res.render("index", { todoArr });
});

app.post("/form-task", (req, res) => {
    let obj = {
        id: Date.now(),
        status: "pending",
        ...req.body
    };
    todoArr.push(obj);
    return res.redirect("/");
})

app.get("/delete", (req, res) => {
    const { id } = req.query;
    const idx = todoArr.findIndex(t => t.id == id);
    if (idx !== -1) todoArr.splice(idx, 1);
    res.redirect("/");
});

app.get("/task-done", (req, res) => {
    const { id } = req.query;
    console.log(id)
    let task = todoArr.find(t => t.id == id);
    if (task) task.status = "completed";
    res.redirect("/");
});

app.get("/edit", (req, res) => {
    const { id } = req.query;
    const task = todoArr.find(t => t.id == id);

    if (!task) {
        return res.redirect("/");
    }

    res.render("edit", { task });
});

app.post("/update-task", (req, res) => {
    const { id, task, priority } = req.body;
    let todo = todoArr.find(t => t.id == id);
    if (todo) {
        todo.task = task;
        todo.priority = priority;
    }
    res.redirect("/");
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
