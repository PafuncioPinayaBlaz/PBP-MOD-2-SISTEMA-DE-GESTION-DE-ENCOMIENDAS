import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PagosService } from './pagos.service';
import { Pago } from './pago.entity';
import { NotFoundException } from '@nestjs/common';

const mockPagoRepo = {
  find: jest.fn(),
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
  createQueryBuilder: jest.fn(() => ({
    select: jest.fn().mockReturnThis(),
    getRawOne: jest.fn().mockResolvedValue({ total: '150.00' }),
  })),
};

describe('PagosService', () => {
  let service: PagosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PagosService,
        { provide: getRepositoryToken(Pago), useValue: mockPagoRepo },
      ],
    }).compile();
    service = module.get<PagosService>(PagosService);
    jest.clearAllMocks();
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('debería retornar lista de pagos', async () => {
      const pagos = [{ id: 1, monto: 50, metodo: 'Efectivo' }];
      mockPagoRepo.find.mockResolvedValue(pagos);
      const result = await service.findAll();
      expect(result).toEqual(pagos);
    });
  });

  describe('create', () => {
    it('debería registrar un pago asociado a un envío', async () => {
      const dto = { envioId: 1, monto: 50, metodo: 'Efectivo' };
      const pago = { id: 1, monto: 50, metodo: 'Efectivo' };
      mockPagoRepo.create.mockReturnValue(pago);
      mockPagoRepo.save.mockResolvedValue(pago);
      const result = await service.create(dto);
      expect(result.monto).toBe(50);
      expect(result.metodo).toBe('Efectivo');
    });
  });

  describe('findOne', () => {
    it('debería lanzar NotFoundException si el pago no existe', async () => {
      mockPagoRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('getTotalIngresos', () => {
    it('debería retornar la suma total de pagos', async () => {
      mockPagoRepo.createQueryBuilder.mockReturnValue({
        select: jest.fn().mockReturnThis(),
        getRawOne: jest.fn().mockResolvedValue({ total: '150.00' }),
      });
      const total = await service.getTotalIngresos();
      expect(total).toBe(150);
    });
  });

  describe('remove', () => {
    it('debería eliminar un pago existente', async () => {
      const pago = { id: 1, monto: 50 };
      mockPagoRepo.findOne.mockResolvedValue(pago);
      mockPagoRepo.delete.mockResolvedValue(undefined);
      await service.remove(1);
      expect(mockPagoRepo.delete).toHaveBeenCalledWith(1);
    });
  });
});
