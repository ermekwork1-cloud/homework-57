import type {User} from "../../types.ts";
import UserItem from "./UserItem.tsx";

interface Props {
    users: User[];
}

const Users = ({users}: Props) => {
    return (
        <div>
            <h2 className='text-center'>Список пользователей</h2>

            {users.map(user => (
                <UserItem
                    key={user.id}
                    user={user}
                />
            ))}
        </div>
    );
};

export default Users;