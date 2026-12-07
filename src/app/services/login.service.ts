import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { catchError, map, Observable, of, tap } from "rxjs";
import { Store } from "@ngrx/store";
import { AuthActions } from "../store/actions/auth.actions";

@Injectable({
  providedIn: "root",
})
export class LoginService {
  private http = inject(HttpClient);
  private store$ = inject(Store);

  authenticate(username: string, password: string) {
    return this.http
        .post("/auth/api/authenticate", { username, password }, { responseType: "json" });    
  }
}
