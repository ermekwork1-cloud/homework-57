import type {User} from "../../types.ts";

interface Props {
    user: User;
}

const UserItem = ({user}: Props) => {
    return (
        <div className='card p-3 mb-2'>
            <h4>Имя: {user.name}</h4>
            <p>Почта: {user.email}</p>
            <p>
                Статус:{user.isActive ? ' Активен' : ' Не активен'}
            </p>
            <p>
                Роль: {user.role || 'Пользователь'}
            </p>
        </div>
    );
};

export default UserItem;