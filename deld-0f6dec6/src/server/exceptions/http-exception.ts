import { Exception } from "enhanced-exception";
import statusBy from "statuses";

export type HttpExceptionOptions = {
  status: number;
  message?: string;
  details?: unknown;
  exposeDetails?: boolean; // default = true if `status < 500`
  cause?: unknown;
};

export type SerializedHttpException = {
  status: number;
  message: string;
  details?: unknown;
};

export class HttpException extends Exception {
  public readonly status: number;
  public readonly details: unknown;
  public readonly exposeDetails: boolean;

  public constructor(options: HttpExceptionOptions) {
    const { status, message, details, exposeDetails, cause } = options;
    super(message ?? statusBy(status), cause);
    this.status = status;
    this.details = details;
    this.exposeDetails = exposeDetails != null ? exposeDetails : status < 500;
  }

  public serialize(): SerializedHttpException {
    return {
      status: this.status,
      message: this.message,
      details: this.exposeDetails ? this.details : undefined
    };
  }
}
