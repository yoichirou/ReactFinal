import fs from "node:fs/promises";
import bodyParser from "body-parser";
import express from "express";
import crypto from "node:crypto";

const app = express();

app.use(express.static("./images"));
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST, PATCH");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

// Rotas Get
app.get("/entradas", async (req, res) => {
  const fileContent = await fs.readFile("./data/entradas.json");
  const entradaData = JSON.parse(fileContent);
  res.status(200).json({ entradas: entradaData });
});

app.get("/pratoP", async (req, res) => {
  const fileContent = await fs.readFile("./data/pratoPrincipal.json");
  const pratoPData = JSON.parse(fileContent);
  res.status(200).json({ pratoP: pratoPData });
});

app.get("/sobremesas", async (req, res) => {
  const fileContent = await fs.readFile("./data/sobremesas.json");
  const sobremesasData = JSON.parse(fileContent);
  res.status(200).json({ sobremesas: sobremesasData });
});

app.get("/user-menu", async (req, res) => {
  const fileContent = await fs.readFile("./data/user-menu.json");
  const menu = JSON.parse(fileContent);
  res.status(200).json({ menu });
});

app.get("/users", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);
  res.status(200).json({ users });
});

// Rota para conseguir roles.
app.get("/users-roles", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent).map((u) => ({
    name: u.name,
    role: u.role,
  }));
  res.status(200).json({ users });
});

//Rota de update de users
const ROLES = ["consumidor", "gestor", "cozinheiro"];
app.put("/user-update", async (req, res) => {
  const { name, role } = req.body;

  if (!ROLES.includes(role)) {
    return res.status(400).json({ message: "Role inválida." });
  }

  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const user = users.find((u) => u.name === name);
  if (!user) {
    return res.status(404).json({ message: "Utilizador não encontrado." });
  }

  user.role = role;
  await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "Role atualizada!" });
});

app.put("/user-menu", async (req, res) => {
  const menu = req.body.menu;
  await fs.writeFile("./data/user-menu.json", JSON.stringify(menu));
  res.status(200).json({ message: "User Menu updated!" });
});

// rota de registo
app.post("/signup", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const newUser = req.body;
  users.push(newUser);

  await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "User Inserido!" });
});

// rota de registo de novo "Menu"
const ficheiros = {
  entradas: "./data/entradas.json",
  pratoPrincipal: "./data/pratoPrincipal.json",
  sobremesas: "./data/sobremesas.json",
};

app.post("/signup-Menu/:categoria", (req, res) => {
  const ficheiro = ficheiros[req.params.categoria];

  if (!ficheiro) {
    return res.status(400).json({ message: "Categoria inválida." });
  }

  fs.readFile(ficheiro, "utf8")
    .then((fileContent) => {
      const lista = JSON.parse(fileContent);

      const novoPrato = { id: crypto.randomUUID(), ...req.body }
      lista.push(novoPrato);

      return fs.writeFile(ficheiro, JSON.stringify(lista, null, 2))
    })
    .then(() => {
      res.status(200).json({ message: "Prato inserido!" });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({ message: "Erro ao guardar o prato." });
    });
});

// rota de login
app.post("/login", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const email = req.body.email;
  const password = req.body.password;

  const login = users.find((u) => u.email === email && u.password === password);

  if (!login) {
    return res.status(422).json({
      message: "Invalid credentials.",
      errors: { credentials: "Invalid email or password entered." },
    });
  }

  const AuthUser = {
    name: login.name,
    role: login.role,
  };

  res.json(AuthUser);
});

const ESTADOS = ["em confeção", "entregue"];
app.patch("/user-menu/:id", async (req, res) => {  
  const { estado } = req.body;

  if (!ESTADOS.includes(estado)) {
    return res.status(400).json({ message: "Estado inválido." });
  }

  const menu = JSON.parse(await fs.readFile("./data/user-menu.json"));

  const pedido = menu.find((p) => p.id === req.params.id);
  if (!pedido) {
    return res.status(404).json({ message: "Pedido não encontrado." });
  }

  pedido.estado = estado;
  await fs.writeFile("./data/user-menu.json", JSON.stringify(menu, null, 2));
  res.status(200).json({ message: "Estado atualizado!" });
});

// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/menu");
});