import { APIRequestContext } from "@playwright/test";

export class ApiClient {
    request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }
}