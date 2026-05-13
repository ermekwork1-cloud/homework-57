export type Role = 'Админ' | 'Пользователь' | 'Редактор';

export interface User {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    role: Role;
}

export interface UserMutation {
    name: string;
    email: string;
    isActive: boolean;
    role: Role | '';
}