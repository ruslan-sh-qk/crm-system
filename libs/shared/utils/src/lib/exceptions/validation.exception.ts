import { HttpException, HttpStatus, ValidationError } from '@nestjs/common';

type TValidationError = {
  property: string;
  value: string;
  constraints: Record<string, string> | undefined;
};

export class ValidationException extends HttpException {
  constructor(errors: TValidationError[]) {
    super(
      {
        message: 'Request failed validation',
        success: false,
        errors,
      },
      HttpStatus.UNPROCESSABLE_ENTITY,
    );
  }
}

export function validationExceptionFactory(errors: ValidationError[]) {
  const flatterErrors = errors.map(({ property, constraints, value }) => ({
    property,
    value,
    constraints,
  }));

  return new ValidationException(flatterErrors);
}
