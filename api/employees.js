import {
  getEmployee,
  getEmployees,
  getRandomEmployee,
  addEmployee,
} from "#db/employees";
// In express, we use Routers to organize related routing middleware
import express from "express";
const router = express.Router();
export default router;

router.get("/", (req, res) => {
  try {
    const employees = getEmployees();
    res.send(employees);
  } catch (e) {
    res.status(500).send("Our database is currently down.");
  }
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /:id.
router.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

router.post("/", (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request must have a body.");
  }
  if (!req.body.name) {
    return res.status(400).send("New employee must have a name.");
  }
  const employee = addEmployee(req.body.name);
  res.status(201).send(employee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployee(+id);
  if (!employee) {
    return res.status(404).send(`Employee #${id} not found.`);
  }
  res.send(employee);
});
