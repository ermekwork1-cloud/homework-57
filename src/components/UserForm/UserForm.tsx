import type {Role, User, UserMutation,} from "../../types.ts";
import {type ChangeEvent, type SubmitEvent, useState} from "react";
import {toast} from "react-toastify";

interface Props {
    onSubmit: (user: User) => void
}

const UserForm = ({onSubmit}: Props) => {
    const [userForm, setUserForm] = useState<UserMutation>({
        name: '',
        email: '',
        isActive: false,
        role: ''
    })

    const onFormSubmit = (event: SubmitEvent) => {
        event.preventDefault();

        if (!userForm.name || !userForm.email) {
            toast.error("Please fill all the required fields");
            return;
        }

        const newUser: User = {
            id: crypto.randomUUID(),
            ...userForm,
            role: userForm.role as Role
        }

        onSubmit(newUser);

        setUserForm({
            name: '',
            email: '',
            isActive: false,
            role: ''
        })
        toast.success("Successfully created");
    }

    const onChangeHandler = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setUserForm(prevState => ({
            ...prevState,
            [event.target.name]: event.target.value
        }))
    }

    const onChangeCheckboxHandler = (event: ChangeEvent<HTMLInputElement>) => {
        setUserForm(prevState => ({
            ...prevState,
            isActive: event.target.checked
        }))
    }
    return (
        <form onSubmit={onFormSubmit}>
            <h2 className='text-center'>Авторизация пользователя</h2>
            <div className='form-group'>
                <label htmlFor="name">Имя</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-control"
                    placeholder='Введите имя'
                    value={userForm.name}
                    onChange={onChangeHandler}
                    required
                />
            </div>
            <div className='form-group'>
                <label htmlFor="email">Почта</label>
                <input
                    type="text"
                    id="email"
                    name="email"
                    className="form-control"
                    placeholder='Введите почту'
                    value={userForm.email}
                    onChange={onChangeHandler}
                    required
                />
            </div>
            <div className="form-check mt-2 mb-2">
                <input
                    className="form-check-input"
                    type="checkbox"
                    checked={userForm.isActive}
                    onChange={onChangeCheckboxHandler}
                    name={'isActive'}
                    id="checkDefault"/>
                <label className="form-check-label" htmlFor="checkDefault">
                    Активен
                </label>
            </div>
            <div>
                <select
                    className='form-select'
                    onChange={onChangeHandler}
                    value={userForm.role}
                    name="role"
                >
                    <option value='' disabled>Выберите роль</option>
                    <option value='Пользователь'>Пользователь</option>
                    <option value='Редактор'>Редактор</option>
                    <option value='Админ'>Админ</option>
                </select>
            </div>
            <button type={'submit'} className={'btn btn-primary mt-3'}>Add user</button>
        </form>
    );
};

export default UserForm;