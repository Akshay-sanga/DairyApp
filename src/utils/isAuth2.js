import { getData } from './storage';

export const isAuth = () => {
    const token = getData('token');
    return !!token;
};