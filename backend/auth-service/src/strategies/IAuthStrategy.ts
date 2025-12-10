// The Strategy Interface
export interface IAuthStrategy {
    signup(data: any): Promise<any>;
    login(credentials: any): Promise<{
        token: string;
        user: {
            id: string;
            name: string;
            email: string;
            role: string;
        };
    } | null>;
}
