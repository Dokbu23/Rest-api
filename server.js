const express = require("express");

const app = express();

app.use(express.json());
const user = [{
    id: 1,
    name: "Jaymar Macailao",
    email: "macailaojaymar@gmail.com",
    sex: "Male",

},
{
    id: 2,
    name: "John Doe",
    email: "JohnDoe@gmail.com",
    sex: "Male",
}
];

app.get("/user", (req, res) => {
    res.json(user);
});

app.post("/user", (req, res) => {
    const newUser = req.body;
    user.push(newUser);
    res.json(user);
});

app.put("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const updatedUser = req.body;
    const index = user.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    // merge updates (preserve id)
    user[index] = Object.assign({}, user[index], updatedUser, { id: user[index].id });
    res.json(user[index]);
});

app.patch("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const updatedFields = req.body;
    const index = user.findIndex(u => u.id === id);
    
        if (index === -1) {
            return res.status(404).json({ message: "User not found" });
        }

        // apply partial updates (preserve id)
        user[index] = Object.assign({}, user[index], updatedFields, { id: user[index].id });
        res.json(user[index]);
    });

app.delete("/user/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = user.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    const deleted = user.splice(index, 1);
    res.json({ message: "User deleted", user: deleted[0] });

    });

app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});