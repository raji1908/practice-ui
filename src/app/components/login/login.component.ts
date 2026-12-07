import { Component, inject } from "@angular/core";
import { LoginService } from "../../services/login.service";
import { AuthActions } from "../../store/actions/auth.actions";
import { Store } from "@ngrx/store";

@Component({
    selector: "app-login",
    templateUrl: "./login.component.html",
    styleUrls: ["./login.component.scss"]
})
export class LoginComponent {
    username: string = "";
    password: string = "";
    loginService = inject(LoginService);
    store$ = inject(Store);

    login() {
        this.store$.dispatch(AuthActions.login({ username: this.username, password: this.password }));
    }
}