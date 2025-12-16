export interface User {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    role_id: number;
    role: string;
}

export const defaultUser: User = {
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    role_id: 2,
    role: ""
}