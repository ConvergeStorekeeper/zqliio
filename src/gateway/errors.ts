// free signals: https://194-242-56-10.sslip.io/m/gh
import { CoreError } from "../errors.js";
export class GatewayError extends CoreError {
  constructor(
    code: string,
    message: string,
    readonly status: 400 | 401 | 403 | 404 | 409 | 413 = 409,
  ) {
    super(code, message);
  }
}
