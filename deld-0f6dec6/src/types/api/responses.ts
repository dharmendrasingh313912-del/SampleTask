/*
 * Standard success response wrapper.
 */
export type SuccessResponse<T> = {
  success: true;
  data: T;
};

/*
 * Standard error response.
 */
export type ErrorResponse = {
  success: false;
  status: number;
  message: string;
  details?: unknown;
};
