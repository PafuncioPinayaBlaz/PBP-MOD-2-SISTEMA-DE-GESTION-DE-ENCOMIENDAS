import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { EncomiendaService } from './encomienda.service';
import { Encomienda } from './encomienda.entity';
import { Seguro } from './seguro.entity';
import { NotFoundException } from '@nestjs/common';

const mockEncomiendaRepo = {
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  delete: jest.fn(),
};

const mockSeguroRepo = {
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
};

describe('EncomiendaService', () => {
  let service: EncomiendaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EncomiendaService,
        { provide: getRepositoryToken(Encomienda), useValue: mockEncomiendaRepo },
        { provide: getRepositoryToken(Seguro), useValue: mockSeguroRepo },
      ],
    }).compile();
    service = module.get<EncomiendaService>(EncomiendaService);
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('debería registrar encomienda con remitente y destinatario', async () => {
      const dto = {
        codigo: 'ENC-001',
        remitenteId: 1,
        destinatarioId: 2,
        descripcion: 'Ropa',
        peso: 5.5,
        volumen: 0.3,
        valorDeclarado: 200,
      };
      const encomienda = { id: 1, codigo: 'ENC-001' };
      mockEncomiendaRepo.create.mockReturnValue(encomienda);
      mockEncomiendaRepo.save.mockResolvedValue(encomienda);
      const result = await service.create(dto);
      expect(result.codigo).toBe('ENC-001');
    });
  });

  describe('findOne', () => {
    it('debería lanzar NotFoundException si no existe', async () => {
      mockEncomiendaRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('addSeguro', () => {
    it('debería agregar seguro a encomienda', async () => {
      const dto = { encomiendaId: 1, monto: 20, descripcion: 'Seguro básico' };
      const seguro = { id: 1, monto: 20 };
      mockSeguroRepo.create.mockReturnValue(seguro);
      mockSeguroRepo.save.mockResolvedValue(seguro);
      const result = await service.addSeguro(dto);
      expect(result.monto).toBe(20);
    });
  });
});
