import { Test, TestingModule } from '@nestjs/testing';
import { AuthorService } from './author.service';
import { ConfigModule } from '../config/config.module';
import { AuthorController } from './author.controller';

describe('AuthorService', () => {
  let service: AuthorService;
  let controller: AuthorController
  const mockProvider = {
    findAll: async () => [{ id: 'id' }],
    findfeatureAuthor: async () => [{ id: 'id' }],
    findOne: async () => [{ id: 'id' }],
    create: async () => [{ id: 'id' }],
  }


  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule],
      providers: [AuthorService],
      controllers: [AuthorController]
    }).compile();

    controller = module.get<AuthorController>(AuthorController)
    service = module.get<AuthorService>(AuthorService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe(('findOne'), () => {
    it('should return correct response', async () => {
      const episodeId = 'id';
      const result = await controller.findUser(episodeId)
      expect(result).toEqual({ id: 'id' })
    })
  })

});
