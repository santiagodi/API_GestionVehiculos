import express, { Request, Response } from "express";

const app = express();
const port = 3000;

app.use(express.json());

interface Vehicle {
  id: number;
  brand: string;
  model: string;
  year: number;
  available: boolean;
}

const vehicles: Vehicle[] = [
  { id: 1, brand: "Toyota", model: "Hilux", year: 2020, available: true },
  { id: 2, brand: "Chevrolet", model: "Spark", year: 2018, available: false }
];

// GET
app.get("/vehicles", (req: Request, res: Response) => {
  res.json(vehicles);
});

// GET available
app.get("/available-vehicles", (req: Request, res: Response) => {
  res.json(vehicles.filter(v => v.available));
});

// POST
app.post("/vehicles", (req: Request, res: Response) => {
  const { brand, model, year } = req.body;

  if (!brand || !model || !year) {
    return res.status(400).json({ error: "brand, model y year son requeridos" });
  }

  const newVehicle: Vehicle = {
    id: vehicles.length > 0 ? vehicles[vehicles.length - 1].id + 1 : 1,
    brand,
    model,
    year,
    available: true
  };

  vehicles.push(newVehicle);

  res.status(201).json({
    message: "Vehiculo añadido exitosamente",
    vehicle: newVehicle
  });
});

// PUT
app.put("/vehicles", (req: Request, res: Response) => {
  const { id, brand, model, year, available } = req.body;

  if (!id || !brand || !model || !year || available === undefined) {
    return res.status(400).json({ error: "Todos los campos son requeridos" });
  }

  const index = vehicles.findIndex(v => v.id === id);
  const vehicle: Vehicle = { id, brand, model, year, available };

  if (index === -1) {
    vehicles.push(vehicle);
    return res.json({ message: "Vehiculo añadido exitosamentey" });
  }

  vehicles[index] = vehicle;
  res.json({ message: "Vehiculo actualizado exitosamente" });
});

// PATCH
app.patch("/vehicles", (req: Request, res: Response) => {
  const { id, ...updates } = req.body;

  if (!id) return res.status(400).json({ error: "id requerido" });

  const vehicle = vehicles.find(v => v.id === id);
  if (!vehicle) return res.status(404).json({ error: "Vehiculo no encontrado" });

  Object.assign(vehicle, updates);

  res.json({ message: "Vehiculo actualizado parcialmente", vehicle });
});

// DELETE
app.delete("/vehicles", (req: Request, res: Response) => {
  const { id } = req.body;

  if (!id) return res.status(400).json({ error: "id requerido" });

  const index = vehicles.findIndex(v => v.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Vehiculo no encontrado" });
  }

  vehicles.splice(index, 1);

  res.json({ message: "Vehiculo eliminado exitosamente" });
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
