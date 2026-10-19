import { BadRequestException, NotFoundException } from '@nestjs/common';
import { PoliciesController } from './policies.controller';
import { DEFAULT_POLICY_CATEGORIES, PoliciesService } from './policies.service';

const ROW = {
  id: 'pol-1',
  title: 'Leave policy',
  category: 'Leave',
  description: null,
  fileName: 'leave.pdf',
  fileSize: BigInt(2048),
  mimeType: 'application/pdf',
  createdAt: new Date('2026-10-01T00:00:00Z'),
  updatedAt: new Date('2026-10-01T00:00:00Z'),
  storagePath: 'company-policies/old.pdf',
  uploadedByUser: { fullName: 'Hema HR' },
};

const FILE = {
  originalname: 'Leave Policy 2026.PDF',
  mimetype: 'application/pdf',
  size: 4096,
  buffer: Buffer.from('%PDF-1.4'),
} as Express.Multer.File;

const makeService = (over: Record<string, unknown> = {}) => {
  const policy = {
    findMany: jest.fn().mockResolvedValue([ROW]),
    findUnique: jest.fn().mockResolvedValue(ROW),
    create: jest.fn().mockResolvedValue(ROW),
    update: jest.fn().mockResolvedValue(ROW),
    delete: jest.fn().mockResolvedValue(ROW),
    ...over,
  };
  const prisma = { policyDocument: policy };
  const storage = {
    upload: jest.fn().mockResolvedValue(undefined),
    remove: jest.fn().mockResolvedValue(undefined),
    createSignedUrl: jest.fn().mockResolvedValue('https://signed.example/x'),
  };
  const service = new PoliciesService(prisma as never, storage as never);
  return { service, policy, storage };
};

describe('PoliciesService', () => {
  describe('listing', () => {
    it('returns policies without exposing storage paths, with a plain file size', async () => {
      const { service } = makeService();
      const [item] = await service.list({});

      expect(item).toMatchObject({
        id: 'pol-1',
        title: 'Leave policy',
        fileSize: 2048,
        uploadedByName: 'Hema HR',
      });
      expect(item).not.toHaveProperty('storagePath');
      expect(item).not.toHaveProperty('uploadedByUser');
      expect(() => JSON.stringify(item)).not.toThrow();
    });

    it('groups by category then title', async () => {
      const { service, policy } = makeService();
      await service.list({});
      expect(policy.findMany.mock.calls[0][0].orderBy).toEqual([
        { category: 'asc' },
        { title: 'asc' },
      ]);
    });

    it('filters by category ignoring case', async () => {
      const { service, policy } = makeService();
      await service.list({ category: ' leave ' });
      expect(policy.findMany.mock.calls[0][0].where.category).toEqual({
        equals: 'leave',
        mode: 'insensitive',
      });
    });

    it('searches title, description and file name', async () => {
      const { service, policy } = makeService();
      await service.list({ search: 'overtime' });
      const or = policy.findMany.mock.calls[0][0].where.OR;
      expect(or).toHaveLength(3);
      expect(JSON.stringify(or)).toContain('overtime');
    });

    it('applies no filter when none is given', async () => {
      const { service, policy } = makeService();
      await service.list({});
      const where = policy.findMany.mock.calls[0][0].where;
      expect(where.category).toBeUndefined();
      expect(where.OR).toBeUndefined();
    });
  });

  describe('categories', () => {
    it('offers the usual ones plus any HR added, once each, sorted', async () => {
      const { service } = makeService({
        findMany: jest
          .fn()
          .mockResolvedValue([
            { category: 'leave' },
            { category: 'Work From Home' },
          ]),
      });
      const categories = await service.categories();

      expect(categories).toContain('Work From Home');
      expect(categories.filter((c) => c.toLowerCase() === 'leave')).toEqual([
        'Leave',
      ]);
      expect(categories).toEqual(
        [...categories].sort((a, b) => a.localeCompare(b)),
      );
      for (const usual of DEFAULT_POLICY_CATEGORIES)
        expect(categories).toContain(usual);
    });
  });

  describe('uploading', () => {
    it('stores the file under a random name in the policies folder, never the uploaded name', async () => {
      const { service, storage, policy } = makeService();
      await service.create(
        { title: 'Leave policy', category: 'Leave' },
        FILE,
        'user-1',
      );

      const [, path, body, type] = storage.upload.mock.calls[0];
      expect(path).toMatch(/^company-policies\/[0-9a-f-]{36}\.pdf$/);
      expect(path).not.toContain('Leave Policy');
      expect(body).toBe(FILE.buffer);
      expect(type).toBe('application/pdf');
      expect(policy.create.mock.calls[0][0].data).toMatchObject({
        title: 'Leave policy',
        category: 'Leave',
        storagePath: path,
        fileSize: 4096,
        mimeType: 'application/pdf',
        uploadedBy: 'user-1',
      });
    });

    it('reuses an existing category spelling so filters do not split', async () => {
      const { service, policy } = makeService();
      await service.create({ title: 'T', category: 'oVERtime' }, FILE, 'u');
      expect(policy.create.mock.calls[0][0].data.category).toBe('Overtime');
    });

    it('accepts a brand-new category as typed', async () => {
      const { service, policy } = makeService();
      await service.create(
        { title: 'T', category: 'Work From Home' },
        FILE,
        'u',
      );
      expect(policy.create.mock.calls[0][0].data.category).toBe(
        'Work From Home',
      );
    });

    it('strips any path from the stored file name', async () => {
      const { service, policy } = makeService();
      await service.create(
        { title: 'T', category: 'Leave' },
        { ...FILE, originalname: '..\\..\\secret/../evil.pdf' },
        'u',
      );
      expect(policy.create.mock.calls[0][0].data.fileName).toBe('evil.pdf');
    });

    it('stores an empty description as nothing', async () => {
      const { service, policy } = makeService();
      await service.create(
        { title: 'T', category: 'Leave', description: '' },
        FILE,
        'u',
      );
      expect(policy.create.mock.calls[0][0].data.description).toBeNull();
    });

    it('removes the uploaded file again if saving fails', async () => {
      const { service, storage } = makeService({
        create: jest.fn().mockRejectedValue(new Error('db down')),
      });
      await expect(
        service.create({ title: 'T', category: 'Leave' }, FILE, 'u'),
      ).rejects.toThrow('db down');

      const uploadedPath = storage.upload.mock.calls[0][1];
      expect(storage.remove).toHaveBeenCalledWith(expect.anything(), [
        uploadedPath,
      ]);
    });
  });

  describe('editing', () => {
    it('changes the details without touching storage', async () => {
      const { service, storage, policy } = makeService();
      await service.update('pol-1', { title: 'New title' });

      expect(policy.update.mock.calls[0][0].data).toMatchObject({
        title: 'New title',
      });
      expect(policy.update.mock.calls[0][0].data).not.toHaveProperty(
        'storagePath',
      );
      expect(storage.upload).not.toHaveBeenCalled();
      expect(storage.remove).not.toHaveBeenCalled();
    });

    it('clears the description when sent empty, and leaves it alone when absent', async () => {
      const cleared = makeService();
      await cleared.service.update('pol-1', { description: '' });
      expect(
        cleared.policy.update.mock.calls[0][0].data.description,
      ).toBeNull();

      const untouched = makeService();
      await untouched.service.update('pol-1', { title: 'x' });
      expect(
        untouched.policy.update.mock.calls[0][0].data.description,
      ).toBeUndefined();
    });

    it('replaces the file: stores the new one, saves it, then deletes the old one', async () => {
      const { service, storage, policy } = makeService();
      await service.update('pol-1', {}, FILE);

      const newPath = storage.upload.mock.calls[0][1];
      expect(policy.update.mock.calls[0][0].data).toMatchObject({
        storagePath: newPath,
        fileName: 'Leave Policy 2026.PDF',
        fileSize: 4096,
      });
      expect(storage.remove).toHaveBeenCalledTimes(1);
      expect(storage.remove).toHaveBeenCalledWith(expect.anything(), [
        'company-policies/old.pdf',
      ]);
      expect(storage.upload.mock.invocationCallOrder[0]).toBeLessThan(
        storage.remove.mock.invocationCallOrder[0],
      );
    });

    it('keeps the old file and drops the new one if saving the replacement fails', async () => {
      const { service, storage } = makeService({
        update: jest.fn().mockRejectedValue(new Error('db down')),
      });
      await expect(service.update('pol-1', {}, FILE)).rejects.toThrow(
        'db down',
      );

      const newPath = storage.upload.mock.calls[0][1];
      expect(storage.remove).toHaveBeenCalledTimes(1);
      expect(storage.remove).toHaveBeenCalledWith(expect.anything(), [newPath]);
    });

    it('404s for an unknown policy and uploads nothing', async () => {
      const { service, storage } = makeService({
        findUnique: jest.fn().mockResolvedValue(null),
      });
      await expect(service.update('nope', {}, FILE)).rejects.toBeInstanceOf(
        NotFoundException,
      );
      expect(storage.upload).not.toHaveBeenCalled();
    });
  });

  describe('opening and deleting', () => {
    it('gives a short-lived signed link to the stored file', async () => {
      const { service, storage } = makeService();
      await expect(service.getFileUrl('pol-1')).resolves.toEqual({
        url: 'https://signed.example/x',
      });
      expect(storage.createSignedUrl).toHaveBeenCalledWith(
        expect.anything(),
        'company-policies/old.pdf',
      );
    });

    it('404s for a missing policy when opening or deleting', async () => {
      const { service } = makeService({
        findUnique: jest.fn().mockResolvedValue(null),
      });
      await expect(service.getFileUrl('nope')).rejects.toBeInstanceOf(
        NotFoundException,
      );
      await expect(service.remove('nope')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('deletes the record, then the stored file', async () => {
      const { service, storage, policy } = makeService();
      await service.remove('pol-1');

      expect(policy.delete).toHaveBeenCalledWith({ where: { id: 'pol-1' } });
      expect(storage.remove).toHaveBeenCalledWith(expect.anything(), [
        'company-policies/old.pdf',
      ]);
      expect(policy.delete.mock.invocationCallOrder[0]).toBeLessThan(
        storage.remove.mock.invocationCallOrder[0],
      );
    });
  });
});

describe('PoliciesController', () => {
  const makeController = () => {
    const policies = {
      list: jest.fn().mockResolvedValue([]),
      categories: jest.fn().mockResolvedValue([]),
      getFileUrl: jest.fn(),
      create: jest.fn().mockResolvedValue({
        id: 'pol-1',
        title: 'Leave policy',
        category: 'Leave',
      }),
      update: jest.fn().mockResolvedValue({ id: 'pol-1' }),
      remove: jest.fn().mockResolvedValue({ id: 'pol-1', title: 'Leave' }),
    };
    const audit = { log: jest.fn().mockResolvedValue(undefined) };
    const controller = new PoliciesController(
      policies as never,
      audit as never,
    );
    return { controller, policies, audit };
  };
  const user = { id: 'user-1' } as never;

  it('refuses an upload with no file', async () => {
    const { controller, policies } = makeController();
    await expect(
      controller.create({ title: 'x', category: 'Leave' }, undefined, user),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(policies.create).not.toHaveBeenCalled();
  });

  it('records who uploaded, changed and deleted a policy', async () => {
    const { controller, audit } = makeController();
    await controller.create({ title: 'x', category: 'Leave' }, FILE, user);
    await controller.update('pol-1', { title: 'y' }, FILE, user);
    await controller.remove('pol-1', user);

    expect(audit.log.mock.calls.map((c) => c[0].action)).toEqual([
      'POLICY_UPLOADED',
      'POLICY_UPDATED',
      'POLICY_DELETED',
    ]);
    expect(audit.log.mock.calls[1][0].metadata).toEqual({
      replacedFile: true,
    });
    for (const [entry] of audit.log.mock.calls) {
      expect(entry.actorId).toBe('user-1');
      expect(entry.entityType).toBe('PolicyDocument');
    }
  });
});
