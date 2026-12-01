import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments
} from 'class-validator';

@ValidatorConstraint({ name: 'IsAfterOrEqual', async: false })
export class IsAfterOrEqualConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args: ValidationArguments): boolean {
    if (value === null || value === undefined) return true;
    const relatedValue = (args.object as Record<string, unknown>)[
      args.constraints[0]
    ];
    if (relatedValue === null || relatedValue === undefined) return true;
    return Number(value) >= Number(relatedValue);
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be equal or greater than ${args.constraints[0]}`;
  }
}

export function IsAfterOrEqual(
  property: string,
  validationOptions?: ValidationOptions
): PropertyDecorator {
  return function (object: object, propertyName: string | symbol) {
    registerDecorator({
      name: 'IsAfterOrEqual',
      target: object.constructor,
      propertyName: propertyName as string,
      options: validationOptions,
      constraints: [property],
      validator: IsAfterOrEqualConstraint
    });
  };
}
