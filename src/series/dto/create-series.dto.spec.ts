import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateSeriesDto } from './create-series.dto.js';

describe('CreateSeriesDto', () => {
  const validateDto = async (input: Record<string, unknown>) => {
    const dto = plainToInstance(CreateSeriesDto, input);
    return validate(dto);
  };

  const baseInput = {
    nameEn: 'Test Series',
    nameRu: 'Тест серия',
    nameTk: 'Test serija'
  };

  it('should pass when endYear is greater than startYear', async () => {
    const errors = await validateDto({
      ...baseInput,
      startYear: 1990,
      endYear: 2000
    });
    expect(errors).toHaveLength(0);
  });

  it('should pass when endYear equals startYear', async () => {
    const errors = await validateDto({
      ...baseInput,
      startYear: 1990,
      endYear: 1990
    });
    expect(errors).toHaveLength(0);
  });

  it('should pass when years are not provided', async () => {
    const errors = await validateDto(baseInput);
    expect(errors).toHaveLength(0);
  });

  it('should pass when only startYear is provided', async () => {
    const errors = await validateDto({ ...baseInput, startYear: 1990 });
    expect(errors).toHaveLength(0);
  });

  it('should fail when endYear is less than startYear', async () => {
    const errors = await validateDto({
      ...baseInput,
      startYear: 1990,
      endYear: 1989
    });
    const endYearError = errors.find((e) => e.property === 'endYear');
    expect(endYearError).toBeDefined();
    expect(endYearError?.constraints).toHaveProperty('IsAfterOrEqual');
  });

  const currentYear = new Date().getFullYear();

  it('should pass when endYear equals the current year', async () => {
    const errors = await validateDto({
      ...baseInput,
      startYear: 1990,
      endYear: currentYear
    });
    expect(errors).toHaveLength(0);
  });

  it('should fail when endYear is greater than the current year', async () => {
    const errors = await validateDto({
      ...baseInput,
      startYear: 1990,
      endYear: currentYear + 1
    });
    const endYearError = errors.find((e) => e.property === 'endYear');
    expect(endYearError).toBeDefined();
    expect(endYearError?.constraints).toHaveProperty('IsNotFutureYear');
  });

  it('should pass when startYear equals the current year', async () => {
    const errors = await validateDto({ ...baseInput, startYear: currentYear });
    expect(errors).toHaveLength(0);
  });

  it('should fail when startYear is greater than the current year', async () => {
    const errors = await validateDto({
      ...baseInput,
      startYear: currentYear + 1
    });
    const startYearError = errors.find((e) => e.property === 'startYear');
    expect(startYearError).toBeDefined();
    expect(startYearError?.constraints).toHaveProperty('IsNotFutureYear');
  });
});
