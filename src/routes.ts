import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { FastifyTypedInstance } from "./types";

interface User {
  id: number;
  name: string;
  email: string;
}

const users: User[] = [];
export async function routes(app: FastifyTypedInstance) {
  app.get("/", async (request, reply) => {
    return { message: "Hello, world!" };
  });

  app.get(
    "/users",
    {
      schema: {
        description: "Get all users",
        tags: ["users"],
        summary: "List Users",
        response: {
          200: z.array(
            z.object({
              id: z.number(),
              name: z.string(),
              email: z.string(),
            })
          ),
        },
      },
    },
    () => {
      return users;
    }
  );

  app.post(
    "/users",
    {
      schema: {
        description: "Create a new user",
        tags: ["users"],
        summary: "Create User",
        body: z.object({
          name: z.string(),
          email: z.string().email(),
        }),
        response: {
          201: z.object({
            id: z.number(),
            name: z.string(),
            email: z.string().email(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { name, email } = request.body as { name: string; email: string };
      const newUser: User = {
        id: users.length + 1,
        name,
        email,
      };
      users.push(newUser);

      return reply.status(201).send(newUser);
    }
  );
}
