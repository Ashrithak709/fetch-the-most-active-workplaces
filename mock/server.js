const express = require("express");
const app = express();
const port = 3000;

const workplaces = [
  { id: 1, name: "Martian Hydro" },
  { id: 2, name: "Luna Greens" },
  { id: 3, name: "Red Diamond Mines" },
  { id: 4, name: "Olympus Foundry" }
];

const workers = [
  { id: 1, name: "Dmitri David" },
  { id: 2, name: "Chike Williams" },
  { id: 3, name: "Fatima Khan" },
  { id: 4, name: "Rina Patel" }
];

const shifts = [
  // Workplace 1: 4 shifts (top)
  { id: 1, workplaceId: 1, workerId: 1 },
  { id: 2, workplaceId: 1, workerId: 2 },
  { id: 3, workplaceId: 1, workerId: 2 },
  { id: 4, workplaceId: 1, workerId: 3 },
  // Workplace 3: 3 shifts
  { id: 5, workplaceId: 3, workerId: 4 },
  { id: 6, workplaceId: 3, workerId: 1 },
  { id: 7, workplaceId: 3, workerId: 3 },
  // Workplace 2: 2 shifts
  { id: 8, workplaceId: 2, workerId: 2 },
  { id: 9, workplaceId: 2, workerId: 4 },
  // Workplace 4: 1 shift
  { id: 10, workplaceId: 4, workerId: 1 }
];

app.get("/workplaces", (_, res) => res.json(workplaces));
app.get("/workers",    (_, res) => res.json(workers));
app.get("/shifts",     (_, res) => res.json(shifts));

app.listen(port, () => console.log(`Mock API running on http://localhost:${port}`));
