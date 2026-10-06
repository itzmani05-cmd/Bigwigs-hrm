import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { EmployeePhotoService } from './employee-photo.service';

const file = (originalname = 'Me.PNG') =>
  ({
    originalname,
    mimetype: 'image/png',
    buffer: Buffer.from('img'),
    size: 3,
  }) as Express.Multer.File;

describe('EmployeePhotoService', () => {
  const prisma = {
    employee: { findUnique: jest.fn(), update: jest.fn() },
  };
  const rbac = { getUserPermissionKeys: jest.fn() };
  const storage = {
    upload: jest.fn(),
    remove: jest.fn(),
    createSignedUrl: jest.fn(),
  };
  const self = { id: 'user-1' } as never;
  const hr = { id: 'user-hr' } as never;

  let service: EmployeePhotoService;
  beforeEach(() => {
    jest.clearAllMocks();
    rbac.getUserPermissionKeys.mockResolvedValue(new Set());
    service = new EmployeePhotoService(
      prisma as any,
      rbac as any,
      storage as any,
    );
  });

  describe('getPhotoUrl', () => {
    it('is null when the employee has no photo', async () => {
      prisma.employee.findUnique.mockResolvedValue({ profilePhotoUrl: null });
      await expect(service.getPhotoUrl('emp-1')).resolves.toBeNull();
    });

    it('returns an external URL unchanged without signing', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        profilePhotoUrl: 'https://cdn.example.com/me.png',
      });
      await expect(service.getPhotoUrl('emp-1')).resolves.toBe(
        'https://cdn.example.com/me.png',
      );
      expect(storage.createSignedUrl).not.toHaveBeenCalled();
    });

    it('signs a stored key once and reuses it while fresh', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        profilePhotoUrl: 'emp-1/photo/a.png',
      });
      storage.createSignedUrl.mockResolvedValue('https://signed/a.png');

      await expect(service.getPhotoUrl('emp-1')).resolves.toBe(
        'https://signed/a.png',
      );
      await expect(service.getPhotoUrl('emp-1')).resolves.toBe(
        'https://signed/a.png',
      );
      expect(storage.createSignedUrl).toHaveBeenCalledTimes(1);
    });

    it('404s for an unknown employee', async () => {
      prisma.employee.findUnique.mockResolvedValue(null);
      await expect(service.getPhotoUrl('nope')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('upload', () => {
    it('lets people change their own photo and stores a fresh, lower-cased key', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        userId: 'user-1',
        profilePhotoUrl: null,
      });

      const result = await service.upload('emp-1', file(), self);

      const [, path] = storage.upload.mock.calls[0] as [string, string];
      expect(path).toMatch(/^emp-1\/photo\/[0-9a-f-]{36}\.png$/);
      expect(result).toEqual({ profilePhotoUrl: path });
      expect(prisma.employee.update).toHaveBeenCalledWith({
        where: { id: 'emp-1' },
        data: { profilePhotoUrl: path, updatedBy: 'user-1' },
      });
      // Own photo: no permission lookup needed.
      expect(rbac.getUserPermissionKeys).not.toHaveBeenCalled();
    });

    it("blocks changing someone else's photo without employees:update", async () => {
      prisma.employee.findUnique.mockResolvedValue({
        userId: 'user-1',
        profilePhotoUrl: null,
      });

      await expect(
        service.upload('emp-1', file(), { id: 'user-2' } as never),
      ).rejects.toBeInstanceOf(ForbiddenException);
      expect(storage.upload).not.toHaveBeenCalled();
    });

    it('lets HR replace a photo, deleting the old stored file', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        userId: 'user-1',
        profilePhotoUrl: 'emp-1/photo/old.png',
      });
      rbac.getUserPermissionKeys.mockResolvedValue(
        new Set(['employees:update']),
      );

      await service.upload('emp-1', file(), hr);

      expect(storage.remove).toHaveBeenCalledWith(expect.any(String), [
        'emp-1/photo/old.png',
      ]);
    });

    it('removes the uploaded file again when saving the employee fails', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        userId: 'user-1',
        profilePhotoUrl: null,
      });
      prisma.employee.update.mockRejectedValueOnce(new Error('db down'));

      await expect(service.upload('emp-1', file(), self)).rejects.toThrow(
        'db down',
      );
      const [, uploadedPath] = storage.upload.mock.calls[0] as [string, string];
      expect(storage.remove).toHaveBeenCalledWith(expect.any(String), [
        uploadedPath,
      ]);
    });
  });

  describe('remove', () => {
    it('clears the photo and deletes the stored file', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        userId: 'user-1',
        profilePhotoUrl: 'emp-1/photo/a.png',
      });

      await service.remove('emp-1', self);

      expect(prisma.employee.update).toHaveBeenCalledWith({
        where: { id: 'emp-1' },
        data: { profilePhotoUrl: null, updatedBy: 'user-1' },
      });
      expect(storage.remove).toHaveBeenCalledWith(expect.any(String), [
        'emp-1/photo/a.png',
      ]);
    });

    it('never tries to delete an external URL from storage', async () => {
      prisma.employee.findUnique.mockResolvedValue({
        userId: 'user-1',
        profilePhotoUrl: 'https://cdn.example.com/me.png',
      });

      await service.remove('emp-1', self);

      expect(storage.remove).not.toHaveBeenCalled();
    });
  });
});
