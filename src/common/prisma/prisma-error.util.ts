// src/common/prisma/prisma-error.util.ts

import { ConflictException } from '@nestjs/common';

type PrismaErrorCode = 'P2002' | 'P2003' | 'P2025';

export interface HandleDatabaseErrorOptions {
  action?: 'create' | 'update' | 'save';
  fieldLabel?: string;
  conflictMessage?: string;
}

function hasPrismaErrorCode(error: unknown, code: PrismaErrorCode): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: unknown }).code === code
  );
}

export function isRecordNotFound(error: unknown): boolean {
  return hasPrismaErrorCode(error, 'P2025');
}

export function isUniqueConstraintViolation(error: unknown): boolean {
  return hasPrismaErrorCode(error, 'P2002');
}

export function isForeignKeyConstraintViolation(error: unknown): boolean {
  return hasPrismaErrorCode(error, 'P2003');
}

export function handleDatabaseError(
  error: unknown,
  entityLabel: string,
  options: HandleDatabaseErrorOptions = {}
): never {
  if (isUniqueConstraintViolation(error)) {
    if (options.conflictMessage) {
      throw new ConflictException(options.conflictMessage);
    }

    const action = options.action ?? 'create';
    const fieldLabel = options.fieldLabel ?? 'name';

    throw new ConflictException(
      `${entityLabel} cannot be ${action}d because a record with the same ${fieldLabel} already exists`
    );
  }

  throw error;
}
