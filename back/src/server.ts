import { createServer, IncomingMessage, ServerResponse } from "http";

// Interfaces
interface User {
  id: number;
  email: string;
  first_name?: string;
  last_name?: string;
  avatar?: string;
}

interface Package {
  id: number;
  validation: number;
  data: User;
}

// "Base de datos"
const users: Package[] = [
  {
    id:1,
    validation: 1,
    data:{
      id: 1,
      email: "john.doe@example.com",
      first_name: "John",
      last_name: "Doe",
      avatar: "https://reqres.in/img/faces/1-image.jpg"
    }
    
  },
  {
    id: 2,
    validation:1,
    data:{
      id: 2,
      email: "jane.smith@example.com",
      first_name: "Jane",
      last_name: "Smith",
      avatar: "https://reqres.in/img/faces/2-image.jpg"}
  },
  {
    id: 3,
    validation: 1,
    data:{
      id: 3,
      email: "michael.brown@example.com",
      first_name: "Michael",
      last_name: "Brown",
      avatar: "https://reqres.in/img/faces/3-image.jpg"}
  },
  {
    id: 4,
    validation: 1,
    data:{
      id: 4,
      email: "emily.johnson@example.com",
      first_name: "Emily",
      last_name: "Johnson",
      avatar: "https://reqres.in/img/faces/4-image.jpg"
    }
  },
  {
    id: 5,
    validation: 1,
    data: {
      id: 5,
      email: "david.wilson@example.com",
      first_name: "David",
      last_name: "Wilson",
      avatar: "https://reqres.in/img/faces/5-image.jpg"
    }
  }
];

// Leer body
const getRequestBody = (req: IncomingMessage): Promise<any> => {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
};

const sendJson = (res: ServerResponse, status: number, data: any) => {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });

  res.end(JSON.stringify(data));
};

// SERVIDOR
const server = createServer(async (req, res) => {
  const { method, url } = req;

  // ✅ CORS PREFLIGHT (MUY IMPORTANTE)
  if (method === "OPTIONS") {
    res.writeHead(200, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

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

      const newUser: Package = {
        id: users.length + 1,
        validation: 1,
        data: {
          id: users.length + 1,
          email: body.email,
          first_name,
          last_name,
          avatar: body.avatar
        }
      };

      users.push(newUser);

      return sendJson(res, 201, newUser);

    } catch {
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

      const [first_name, last_name] = (body.name ?? "").split(" ");

      user.data.email = body.email ?? user.data.email;
      user.data.first_name = first_name || user.data.first_name;
      user.data.last_name = last_name || user.data.last_name;
      user.data.avatar = body.avatar ?? user.data.avatar;

      return sendJson(res, 200, user);

    } catch {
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

// START
const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});