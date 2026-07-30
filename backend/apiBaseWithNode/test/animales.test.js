import { describe, test, expect, jest, beforeEach } from '@jest/globals';
import { createAnimal } from '../controller/AnimalesController.js';
import { AnimalesModel } from '../models/AnimalesModel.js';

// Simula el método create de Sequelize
AnimalesModel.create = jest.fn();

describe('Pruebas unitarias - createAnimal', () => {

    let req;
    let res;

    beforeEach(() => {
        req = {
            body: {}
        };
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
        jest.clearAllMocks();
    });

    test('Debe crear un animal correctamente', async () => {
        req.body = {
            nombre: 'Firulais',
            peso: 15
        };
        const animalMock = {
            id: 1,
            nombre: 'Firulais',
            peso: 15
        };

        AnimalesModel.create.mockResolvedValue(animalMock);
        await createAnimal(req, res);
        expect(AnimalesModel.create).toHaveBeenCalledWith({
            nombre: 'Firulais',
            peso: 15
        });
        expect(res.status).toHaveBeenCalledWith(201);
        expect(res.json).toHaveBeenCalledWith(animalMock);
    });

    test('Debe devolver 400 cuando el nombre está vacío', async () => {
        req.body = {
            nombre: '',
            peso: 15
        };
        await createAnimal(req, res);
        expect(res.status).toHaveBeenCalledWith(400);
        expect(res.json).toHaveBeenCalledWith({
            mensaje: 'El nombre es obligatorio.'
        });
        expect(AnimalesModel.create).not.toHaveBeenCalled();
    });
});