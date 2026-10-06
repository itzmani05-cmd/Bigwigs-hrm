import { NotFoundException } from '@nestjs/common';
import { DocumentsService } from './documents.service';

const file = {
  originalname: 'Aadhar Card.PDF',
  mimetype: 'application/pdf',
  buffer: Buffer.from('pdf'),
  size: 2048,
} as Express.Multer.File;

describe('DocumentsService', () => {
  const prisma = {
    employee: { findUnique: jest.fn() },
    employeeDocument: {
      create: jest.fn(),
      findUnique: jest.fn(),
      delete: jest.fn(),
    },
  };
  const storage = {
    upload: jest.fn(),
    remove: jest.fn(),
    createSignedUrl: jest.fn(),
  };

  let service: DocumentsService;
  beforeEach(() => {
    jest.clearAllMocks();
    prisma.employee.findUnique.mockResolvedValue({ id: 'emp-1' });
    service = new DocumentsService(prisma as any, storage as any);
  });

  describe('create', () => {
    const dto = { documentType: 'AADHAR_CARD', documentName: 'Aadhar' };

    it('uploads under the employee folder with a random key and records the file details', async () => {
      prisma.employeeDocument.create.mockResolvedValue({ id: 'doc-1' });

      await service.create('emp-1', dto, file, 'user-hr');

      const [bucket, path, , contentType] = storage.upload.mock.calls[0] as [
        string,
        string,
        Buffer,
        string,
      ];
      expect(bucket).toBe('employee_details');
      // The original filename never becomes part of the key.
      expect(path).toMatch(/^emp-1\/[0-9a-f-]{36}\.pdf$/);
      expect(contentType).toBe('application/pdf');
      expect(
        prisma.employeeDocument.create.mock.calls[0][0].data,
      ).toMatchObject({
        employeeId: 'emp-1',
        storagePath: path,
        fileSize: 2048,
        mimeType: 'application/pdf',
        uploadedBy: 'user-hr',
      });
    });

    it('deletes the uploaded file when the database insert fails', async () => {
      prisma.employeeDocument.create.mockRejectedValueOnce(new Error('db'));

      await expect(
        service.create('emp-1', dto, file, 'user-hr'),
      ).rejects.toThrow('db');
      const [, path] = storage.upload.mock.calls[0] as [string, string];
      expect(storage.remove).toHaveBeenCalledWith('employee_details', [path]);
    });

    it('does not upload anything for an unknown employee', async () => {
      prisma.employee.findUnique.mockResolvedValue(null);

      await expect(
        service.create('nope', dto, file, 'user-hr'),
      ).rejects.toBeInstanceOf(NotFoundException);
      expect(storage.upload).not.toHaveBeenCalled();
    });
  });

  describe('getFileUrl', () => {
    it('signs a stored key', async () => {
      prisma.employeeDocument.findUnique.mockResolvedValue({
        employeeId: 'emp-1',
        storagePath: 'emp-1/a.pdf',
      });
      storage.createSignedUrl.mockResolvedValue('https://signed/a.pdf');

      await expect(service.getFileUrl('emp-1', 'doc-1')).resolves.toEqual({
        url: 'https://signed/a.pdf',
      });
    });

    it('returns a legacy pasted URL as-is', async () => {
      prisma.employeeDocument.findUnique.mockResolvedValue({
        employeeId: 'emp-1',
        storagePath: 'https://drive.example.com/a.pdf',
      });

      await expect(service.getFileUrl('emp-1', 'doc-1')).resolves.toEqual({
        url: 'https://drive.example.com/a.pdf',
      });
      expect(storage.createSignedUrl).not.toHaveBeenCalled();
    });

    it("404s for another employee's document", async () => {
      prisma.employeeDocument.findUnique.mockResolvedValue({
        employeeId: 'emp-2',
        storagePath: 'emp-2/a.pdf',
      });

      await expect(service.getFileUrl('emp-1', 'doc-1')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('remove', () => {
    it('deletes the record and the stored file', async () => {
      prisma.employeeDocument.findUnique.mockResolvedValue({
        employeeId: 'emp-1',
        storagePath: 'emp-1/a.pdf',
      });

      await service.remove('emp-1', 'doc-1');

      expect(prisma.employeeDocument.delete).toHaveBeenCalledWith({
        where: { id: 'doc-1' },
      });
      expect(storage.remove).toHaveBeenCalledWith('employee_details', [
        'emp-1/a.pdf',
      ]);
    });

    it('leaves storage alone for a legacy pasted URL', async () => {
      prisma.employeeDocument.findUnique.mockResolvedValue({
        employeeId: 'emp-1',
        storagePath: 'https://drive.example.com/a.pdf',
      });

      await service.remove('emp-1', 'doc-1');

      expect(storage.remove).not.toHaveBeenCalled();
    });
  });
});
