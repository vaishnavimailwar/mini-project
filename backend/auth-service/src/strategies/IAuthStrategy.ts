//DONE : interface for the strategy pattern login and the signup functions

// The Strategy Interface
export interface IAuthStrategy {
    signup(data: any): Promise<any>;
    login(credentials: any): Promise<{ token: string } | null>;
}