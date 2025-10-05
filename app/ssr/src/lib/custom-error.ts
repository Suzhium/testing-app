import { TCommonApiErrorResponse } from "@/types/common";

export class CustomError {
  readonly title: TCommonApiErrorResponse["title"];
  readonly description: TCommonApiErrorResponse["description"];
  readonly apiPath: TCommonApiErrorResponse["apiPath"];
  readonly originalError: TCommonApiErrorResponse["originalError"];

  constructor(props: TCommonApiErrorResponse) {
    this.title = props.title;
    this.description = props.description;
    this.apiPath = props.apiPath;
    this.originalError = props.originalError;
  }

  get errorTitle() {
    return this.title;
  }
}

export class UnauthorizedError extends CustomError {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  constructor(apiPath: TCommonApiErrorResponse["apiPath"], originalError: any) {
    const title = "Your session has ended";
    const description = "Sign in to continue by tapping the button below.";
    super({ title, description, apiPath, originalError });
  }
}

export class InternalServerError extends CustomError {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  constructor(apiPath: TCommonApiErrorResponse["apiPath"], originalError: any) {
    const title = "There is an issue";
    const description = "Don't worry, this is temporary. Please refresh this page in a moment.";
    super({ title, description, apiPath, originalError });
  }
}

export class ForbiddenError extends CustomError {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  constructor(apiPath: TCommonApiErrorResponse["apiPath"], originalError: any) {
    const title = "Access Denied";
    const description = "Sorry, you don't have permission to access the requested page.";
    super({ title, description, apiPath, originalError });
  }
}

export class NotFoundError extends CustomError {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  constructor(apiPath: TCommonApiErrorResponse["apiPath"], originalError: any) {
    const title = "We have lost this page";
    const description = "The page you are looking for might have been removed, or you had no permission to access the requested page.";
    super({ title, description, apiPath, originalError });
  }
}

export class ServiceUnavailableError extends CustomError {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  constructor(apiPath: TCommonApiErrorResponse["apiPath"], originalError: any) {
    const title = "There is an issue";
    const description = "Don't worry, this is temporary. Please refresh this page in a moment.";

    super({ title, description, apiPath, originalError });
  }
}

export class NetworkError extends CustomError {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  constructor(apiPath: TCommonApiErrorResponse["apiPath"], originalError: any) {
    const title = "No Internet Connection";
    const description = "Make sure your internet connection is active to load this page.";
    super({ title, description, apiPath, originalError });
  }
}

export class RateLimitError extends CustomError {
  // biome-ignore lint/suspicious/noExplicitAny: <explanation>
  constructor(apiPath: TCommonApiErrorResponse["apiPath"], originalError: any) {
    const title = "Too many requests";
    const description = "You have made too many requests. Please try again in a moment.";
    super({ title, description, apiPath, originalError });
  }
}
