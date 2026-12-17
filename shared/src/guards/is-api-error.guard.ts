import type { ApiError } from '../types/api-error.type.js';

export function isApiError(value: unknown): value is ApiError {
  return (
    typeof value === 'object'
    && value !== null
    && 'statusCode' in value
    && typeof value.statusCode === 'number'
    && 'message' in value
    && (
      typeof value.message === 'string'
      || (
        Array.isArray(value.message)
        && value.message.every(
          (message: unknown) => typeof message === 'string',
        )
      )
    )
  );
}