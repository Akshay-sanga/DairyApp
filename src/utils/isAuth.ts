import { getData } from "./storage";

export const isAuth = () => {
    const isAuth = getData('token') as boolean;
    return isAuth;
};