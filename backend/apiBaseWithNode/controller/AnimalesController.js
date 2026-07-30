import { AnimalesModel } from "../models/AnimalesModel.js";

// Obtener todos los animales
export const getAnimales = async (req, res) => {
  try {
    const animales = await AnimalesModel.findAll();
    res.json(animales);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

// Obtener un animal por ID
export const getAnimal = async (req, res) => {
  try {
    const animal = await AnimalesModel.findByPk(req.params.id);
    res.json(animal);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

// Crear un animal
export const createAnimal = async (req, res) => {
  try {
    const { nombre, peso } = req.body;

    if (!nombre?.trim()) {
      return res.status(400).json({
        mensaje: "El nombre es obligatorio."
      });
    }

    if (peso <= 0) {
      return res.status(400).json({
        mensaje: "El peso debe ser mayor que cero."
      });
    }

    const animal = await AnimalesModel.create({
      nombre,
      peso
    });

    res.status(201).json(animal);

  } catch (error) {
    res.status(500).json({
      mensaje: error.message
    });
  }
};

// Actualizar un animal
export const updateAnimal = async (req, res) => {
  try {
    await AnimalesModel.update(req.body, {
      where: {
        id: req.params.id,
      },
    });

    const animal = await AnimalesModel.findByPk(req.params.id);
    res.json(animal);
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};

// Eliminar un animal
export const deleteAnimal = async (req, res) => {
  try {
    await AnimalesModel.destroy({
      where: {
        id: req.params.id,
      },
    });

    res.json({
      mensaje: "Animal eliminado correctamente",
    });
  } catch (error) {
    res.status(500).json({ mensaje: error.message });
  }
};