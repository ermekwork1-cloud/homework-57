import type {User} from "../../types.ts";
import UserItem from "./UserItem.tsx";

interface Props {
    users: User[];
}

const Users = ({users}: Props) => {
    return (
        <div>
            <h2 className='text-center mb-3'>
                Список пользователей
            </h2>
            {users.length === 0 ? (
                <h3 className='text-center'>
                    Пользователей нет<br/>
                    Пройдите авторизацию
                </h3>
            ) : (
                users.map(user => (
                    <UserItem
                        key={user.id}
                        user={user}
                    />
                ))
            )}
        </div>
    );
};

export default Users;