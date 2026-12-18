import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateBookDto } from './create-book.dto.js';

describe('CreateBookDto', () => {
  const validateDto = async (input: Record<string, unknown>) => {
    const dto = plainToInstance(CreateBookDto, input);
    return validate(dto);
  };

  const baseInput = {
    nameEn: 'Test Book',
    nameRu: 'Тестовая книга',
    nameTk: 'Test kitap'
  };

  const currentYear = new Date().getFullYear();

  it('should pass when publishYear equals the current year', async () => {
    const errors = await validateDto({
      ...baseInput,
      publishYear: currentYear
    });
    expect(errors).toHaveLength(0);
  });

  it('should pass when publishYear is not provided', async () => {
    const errors = await validateDto(baseInput);
    expect(errors).toHaveLength(0);
  });

  it('should pass when publishYear is null', async () => {
    const errors = await validateDto({ ...baseInput, publishYear: null });
    expect(errors).toHaveLength(0);
  });

  it('should fail when publishYear is greater than the current year', async () => {
    const errors = await validateDto({
      ...baseInput,
      publishYear: currentYear + 1
    });
    const publishYearError = errors.find((e) => e.property === 'publishYear');
    expect(publishYearError).toBeDefined();
    expect(publishYearError?.constraints).toHaveProperty('IsNotFutureYear');
  });
});
