// src/common/prisma/prisma-error.util.ts

type PrismaErrorCode = 'P2002' | 'P2003' | 'P2025';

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
