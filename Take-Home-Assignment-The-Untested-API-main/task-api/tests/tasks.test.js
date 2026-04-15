const request = require("supertest");
const app = require("../src/app");
const taskService = require("../src/services/taskService");

beforeEach(() => {
  taskService._reset();
});

describe("Tasks API", () => {
  test("GET /tasks returns array", async () => {
    const res = await request(app).get("/tasks");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("POST /tasks creates task", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ title: "Learn Backend", priority: "high" });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Learn Backend");
  });

  test("POST /tasks rejects missing title", async () => {
    const res = await request(app)
      .post("/tasks")
      .send({ priority: "high" });

    expect(res.status).toBe(400);
  });

  test("PATCH /complete marks done", async () => {
    const created = await request(app)
      .post("/tasks")
      .send({ title: "Finish work" });

    const res = await request(app)
      .patch(`/tasks/${created.body.id}/complete`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("done");
  });

  test("PATCH /assign assigns user", async () => {
    const created = await request(app)
      .post("/tasks")
      .send({ title: "New Task" });

    const res = await request(app)
      .patch(`/tasks/${created.body.id}/assign`)
      .send({ assignedTo: "Aarti" });

    expect(res.status).toBe(200);
    expect(res.body.assignedTo).toBe("Aarti");
  });
});