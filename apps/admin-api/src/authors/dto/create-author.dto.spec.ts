import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateAuthorDto } from './create-author.dto.js';

describe('CreateAuthorDto', () => {
  const validateDto = async (input: Record<string, unknown>) => {
    const dto = plainToInstance(CreateAuthorDto, input);
    return validate(dto);
  };

  const baseInput = {
    nameTk: 'Ähmet',
    nameEn: 'Ahmet',
    nameRu: 'Ахмет',
    birthYear: 1970
  };

  it('should pass when deathYear is greater than birthYear', async () => {
    const errors = await validateDto({ ...baseInput, deathYear: 2000 });
    expect(errors).toHaveLength(0);
  });

  it('should pass when deathYear is not provided', async () => {
    const errors = await validateDto(baseInput);
    expect(errors).toHaveLength(0);
  });

  it('should pass when deathYear is null', async () => {
    const errors = await validateDto({ ...baseInput, deathYear: null });
    expect(errors).toHaveLength(0);
  });

  it('should fail when deathYear equals birthYear', async () => {
    const errors = await validateDto({ ...baseInput, deathYear: 1970 });
    const deathYearError = errors.find((e) => e.property === 'deathYear');
    expect(deathYearError).toBeDefined();
    expect(deathYearError?.constraints).toHaveProperty('IsAfter');
  });

  it('should fail when deathYear is less than birthYear', async () => {
    const errors = await validateDto({ ...baseInput, deathYear: 1969 });
    const deathYearError = errors.find((e) => e.property === 'deathYear');
    expect(deathYearError).toBeDefined();
    expect(deathYearError?.constraints).toHaveProperty('IsAfter');
  });

  it('should fail when birthYear is missing', async () => {
    const errors = await validateDto({
      nameTk: baseInput.nameTk,
      nameEn: baseInput.nameEn,
      nameRu: baseInput.nameRu
    });
    expect(errors.length).toBeGreaterThan(0);
  });

  const currentYear = new Date().getFullYear();

  it('should pass when deathYear equals the current year', async () => {
    const errors = await validateDto({ ...baseInput, deathYear: currentYear });
    expect(errors).toHaveLength(0);
  });

  it('should fail when deathYear is greater than the current year', async () => {
    const errors = await validateDto({
      ...baseInput,
      deathYear: currentYear + 1
    });
    const deathYearError = errors.find((e) => e.property === 'deathYear');
    expect(deathYearError).toBeDefined();
    expect(deathYearError?.constraints).toHaveProperty('IsNotFutureYear');
  });

  it('should pass when birthYear equals the current year', async () => {
    const errors = await validateDto({ ...baseInput, birthYear: currentYear });
    expect(errors).toHaveLength(0);
  });

  it('should fail when birthYear is greater than the current year', async () => {
    const errors = await validateDto({
      ...baseInput,
      birthYear: currentYear + 1
    });
    const birthYearError = errors.find((e) => e.property === 'birthYear');
    expect(birthYearError).toBeDefined();
    expect(birthYearError?.constraints).toHaveProperty('IsNotFutureYear');
  });
});
