import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ClientesService } from './clientes.service';
import { Cliente } from './cliente.entity';
import { ContactoCliente } from './contacto-cliente.entity';
import { NotFoundException } from '@nestjs/common';

const mockClienteRepo = {
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

const mockContactoRepo = {
  find: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
};

describe('ClientesService', () => {
  let service: ClientesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClientesService,
        { provide: getRepositoryToken(Cliente), useValue: mockClienteRepo },
        { provide: getRepositoryToken(ContactoCliente), useValue: mockContactoRepo },
      ],
    }).compile();
    service = module.get<ClientesService>(ClientesService);
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('debería retornar lista de clientes', async () => {
      const clientes = [{ id: 1, nombre: 'Juan', apellido: 'Perez' }];
      mockClienteRepo.find.mockResolvedValue(clientes);
      const result = await service.findAll();
      expect(result).toEqual(clientes);
      expect(mockClienteRepo.find).toHaveBeenCalledTimes(1);
    });
  });

  describe('findOne', () => {
    it('debería retornar un cliente por ID', async () => {
      const cliente = { id: 1, nombre: 'Juan', apellido: 'Perez' };
      mockClienteRepo.findOne.mockResolvedValue(cliente);
      const result = await service.findOne(1);
      expect(result).toEqual(cliente);
    });

    it('debería lanzar NotFoundException si no existe', async () => {
      mockClienteRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('debería crear un nuevo cliente', async () => {
      const dto = { nombre: 'Maria', apellido: 'Lopez', ci: '654321' };
      const cliente = { id: 2, ...dto };
      mockClienteRepo.create.mockReturnValue(cliente);
      mockClienteRepo.save.mockResolvedValue(cliente);
      const result = await service.create(dto);
      expect(result).toEqual(cliente);
      expect(mockClienteRepo.save).toHaveBeenCalledWith(cliente);
    });
  });

  describe('update', () => {
    it('debería actualizar un cliente existente', async () => {
      const cliente = { id: 1, nombre: 'Juan', apellido: 'Perez' };
      const updated = { id: 1, nombre: 'Juan Carlos', apellido: 'Perez' };
      mockClienteRepo.findOne
        .mockResolvedValueOnce(cliente)
        .mockResolvedValueOnce(updated);
      mockClienteRepo.update.mockResolvedValue(undefined);
      const result = await service.update(1, { nombre: 'Juan Carlos' });
      expect(result.nombre).toBe('Juan Carlos');
    });
  });

  describe('remove', () => {
    it('debería eliminar un cliente', async () => {
      const cliente = { id: 1, nombre: 'Juan', apellido: 'Perez' };
      mockClienteRepo.findOne.mockResolvedValue(cliente);
      mockClienteRepo.delete.mockResolvedValue(undefined);
      await service.remove(1);
      expect(mockClienteRepo.delete).toHaveBeenCalledWith(1);
    });

    it('debería lanzar NotFoundException al eliminar cliente inexistente', async () => {
      mockClienteRepo.findOne.mockResolvedValue(null);
      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });
});
