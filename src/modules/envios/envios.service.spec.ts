import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { EnviosService } from './envios.service';
import { Envio } from './envio.entity';
import { Entrega } from './entrega.entity';
import { EstadoEnvio } from './estado-envio.entity';
import { NotFoundException } from '@nestjs/common';

const mockEnvioRepo = {
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
};
const mockEntregaRepo = { find: jest.fn(), save: jest.fn() };
const mockEstadoRepo = { find: jest.fn() };

describe('EnviosService', () => {
  let service: EnviosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EnviosService,
        { provide: getRepositoryToken(Envio), useValue: mockEnvioRepo },
        { provide: getRepositoryToken(Entrega), useValue: mockEntregaRepo },
        { provide: getRepositoryToken(EstadoEnvio), useValue: mockEstadoRepo },
      ],
    }).compile();
    service = module.get<EnviosService>(EnviosService);
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('debería retornar lista de envíos', async () => {
      const envios = [{ id: 1, costo: 50 }];
      mockEnvioRepo.find.mockResolvedValue(envios);
      const result = await service.findAll();
      expect(result).toEqual(envios);
    });
  });

  describe('findOne', () => {
    it('debería lanzar NotFoundException si no existe', async () => {
      mockEnvioRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('cambiarEstado', () => {
    it('debería actualizar el estado del envío', async () => {
      const envio = { id: 1, estado: { id: 1, nombre: 'Registrado' } };
      const actualizado = { id: 1, estado: { id: 2, nombre: 'En tránsito' } };
      mockEnvioRepo.findOne
        .mockResolvedValueOnce(envio)
        .mockResolvedValueOnce(actualizado);
      mockEnvioRepo.save.mockResolvedValue(actualizado);
      const result = await service.cambiarEstado(1, { estadoId: 2 });
      expect(result.estado.id).toBe(2);
    });
  });

  describe('findAllEstados', () => {
    it('debería retornar todos los estados', async () => {
      const estados = [
        { id: 1, nombre: 'Registrado' },
        { id: 2, nombre: 'En tránsito' },
        { id: 3, nombre: 'Entregado' },
      ];
      mockEstadoRepo.find.mockResolvedValue(estados);
      const result = await service.findAllEstados();
      expect(result.length).toBe(3);
    });
  });
});
