export type User = {
    id: string;
    name: string;
    surname: string;
    salary: number;
};
export type NewUser = Omit<User, "id">