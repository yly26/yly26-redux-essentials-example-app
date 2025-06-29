export interface AuthState{
    isLoggedIn: boolean;
    username: string | null;
    userId: string | null;
}

// For security reasons, we don't want to expose the userId in the interface
// so we only expose the username, check with https://epicreact.dev/how-to-type-a-react-form-on-submit-handler/
export interface LoginPageFromFields extends HTMLFormControlsCollection{
    username: HTMLInputElement;
}
export interface LoginPageFromElements extends HTMLFormElement{
    readonly elements: LoginPageFromFields;
}
