import { createServer, IncomingMessage, ServerResponse } from "http";
// "Base de datos" en memoria
const users = [
    {
        id: 1,
        email: "john.doe@example.com",
        first_name: "John",
        last_name: "Doe",
        avatar: "https://reqres.in/img/faces/1-image.jpg"
    },
    {
        id: 2,
        email: "jane.smith@example.com",
        first_name: "Jane",
        last_name: "Smith",
        avatar: "https://reqres.in/img/faces/2-image.jpg"
    },
    {
        id: 3,
        email: "michael.brown@example.com",
        first_name: "Michael",
        last_name: "Brown",
        avatar: "https://reqres.in/img/faces/3-image.jpg"
    },
    {
        id: 4,
        email: "emily.johnson@example.com",
        first_name: "Emily",
        last_name: "Johnson",
        avatar: "https://reqres.in/img/faces/4-image.jpg"
    },
    {
        id: 5,
        email: "david.wilson@example.com",
        first_name: "David",
        last_name: "Wilson",
        avatar: "https://reqres.in/img/faces/5-image.jpg"
    }
];
// Helper para leer body JSON
const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });
        req.on("end", () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            }
            catch (err) {
                reject(err);
            }
        });
    });
};
// Respuesta JSON helper
const sendJson = (res, status, data) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
};
// Crear servidor
const server = createServer(async (req, res) => {
    const { method, url } = req;
    // GET /users
    if (method === "GET" && url === "/users") {
        return sendJson(res, 200, users);
    }
    // GET /users/:id
    if (method === "GET" && url?.startsWith("/users/")) {
        const id = Number(url.split("/")[2]);
        const user = users.find(u => u.id === id);
        if (!user) {
            return sendJson(res, 404, { message: "Usuario no encontrado" });
        }
        return sendJson(res, 200, user);
    }
    // POST /users
    if (method === "POST" && url === "/users") {
        try {
            const body = await getRequestBody(req);
            const [first_name, last_name] = (body.name ?? "").split(" ");
            const newUser = {
                id: users.length + 1,
                email: body.email,
                first_name,
                last_name,
                avatar: body.avatar
            };
            users.push(newUser);
            return sendJson(res, 201, newUser);
        }
        catch {
            return sendJson(res, 400, { message: "JSON inválido" });
        }
    }
    // PUT /users/:id
    if (method === "PUT" && url?.startsWith("/users/")) {
        const id = Number(url.split("/")[2]);
        try {
            const body = await getRequestBody(req);
            const user = users.find(u => u.id === id);
            if (!user) {
                return sendJson(res, 404, { message: "Usuario no encontrado" });
            }
            user.name = body.name ?? user.name;
            return sendJson(res, 200, user);
        }
        catch {
            return sendJson(res, 400, { message: "JSON inválido" });
        }
    }
    // DELETE /users/:id
    if (method === "DELETE" && url?.startsWith("/users/")) {
        const id = Number(url.split("/")[2]);
        const index = users.findIndex(u => u.id === id);
        if (index === -1) {
            return sendJson(res, 404, { message: "Usuario no encontrado" });
        }
        const deleted = users.splice(index, 1);
        return sendJson(res, 200, deleted[0]);
    }
    // Ruta no encontrada
    sendJson(res, 404, { message: "Ruta no encontrada" });
});
// Levantar servidor
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
``;
//# sourceMappingURL=server.js.map