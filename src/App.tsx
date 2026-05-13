import './App.css'
import UserForm from "./components/UserForm/UserForm.tsx";
import {useState} from "react";
import type {User} from "./types.ts";
import Users from "./components/Users/Users.tsx";

const App = () => {
    const [users, setUsers] = useState<User[]>([

    ])

    const addUser = (newUser: User) => {
        setUsers(prevState => [...prevState, newUser])
    };
    return (
        <div className="container">
            <div className='row'>
                <div className='col-4 border border-warning-subtle border-3 p-3'>
                    <UserForm
                        onSubmit={addUser}
                    />
                </div>
                <div className='col-7 border border-warning-subtle border-3 p-3 ms-3'>
                    <Users
                        users={users}
                    />
                </div>
            </div>
        </div>
    )
};

export default App
