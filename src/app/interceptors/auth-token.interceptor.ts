import { HttpHandler, HttpInterceptor, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class AuthTokenInterceptor implements HttpInterceptor {
  
    intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = sessionStorage.getItem("authToken");
    if (token) {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    return next.handle(req);
  }
}
