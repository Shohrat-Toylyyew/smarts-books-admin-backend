import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments
} from 'class-validator';

@ValidatorConstraint({ name: 'IsNotFutureYear', async: false })
export class IsNotFutureYearConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    if (value === null || value === undefined) return true;
    const currentYear = new Date().getFullYear();
    return Number(value) <= currentYear;
  }

  defaultMessage(args: ValidationArguments): string {
    const currentYear = new Date().getFullYear();
    return `${args.property} must not be greater than the current year (${currentYear})`;
  }
}

export function IsNotFutureYear(validationOptions?: ValidationOptions): PropertyDecorator {
  return function (object: object, propertyName: string | symbol) {
    registerDecorator({
      name: 'IsNotFutureYear',
      target: object.constructor,
      propertyName: propertyName as string,
      options: validationOptions,
      constraints: [],
      validator: IsNotFutureYearConstraint
    });
  };
}
