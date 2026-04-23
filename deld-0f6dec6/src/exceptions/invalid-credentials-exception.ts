import { Exception } from "enhanced-exception";

type InvalidCredentialsExceptionOptions = {
  credentials: {
    email: string;
    password: string;
  };
  message?: string;
};

class InvalidCredentialsException extends Exception {
  public readonly credentials: {
    email: string;
    password: string;
  };

  public constructor(options: InvalidCredentialsExceptionOptions, cause?: unknown) {
    const { credentials, message } = options;

    super(message ?? "Invalid credentials", cause);
    this.credentials = credentials;
  }
}

export { InvalidCredentialsException, type InvalidCredentialsExceptionOptions };
