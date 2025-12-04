

import { IAuthStrategy } from '../strategies/IAuthStrategy';

// The Context class
export class AuthService {
    private strategy: IAuthStrategy;

    constructor(strategy: IAuthStrategy) {
        this.strategy = strategy;
    }

    setStrategy(strategy: IAuthStrategy) {
        this.strategy = strategy;
    }

    async executeSignup(data: any) {
        return this.strategy.signup(data);
    }

    async executeLogin(credentials: any) {
        return this.strategy.login(credentials);
    }
}