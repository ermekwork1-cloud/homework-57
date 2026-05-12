import './App.css'

const App = () => {


  return (
    <div className="container">
        <div className='row'>
            <div className='col-6 border border-info border-2 p-3'>
                <h2 className='text-center'>Авторизация пользователя</h2>
                <form>
                    <div className='form-group'>
                        <label htmlFor="name"></label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="form-control"
                            placeholder='Введите имя'
                        />
                    </div>
                    <div className='form-group'>
                        <label htmlFor="name"></label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            className="form-control"
                            placeholder='Введите почту'
                        />
                    </div>
                    <div className="form-check mt-2 mb-2">
                        <input className="form-check-input" type="checkbox" value="" id="checkbox"/>
                        <label className="form-check-label" htmlFor="checkbox">
                            Активен
                        </label>
                    </div>
                    <div>
                        <select className='form-select'>
                            <option value='' disabled selected>Выберите роль</option>
                            <option value='пользователь'>Пользователь</option>
                            <option value='редактор'>Редактор</option>
                            <option value='админ'>Админ</option>
                        </select>
                    </div>
                </form>
            </div>
            <div className='col-6 border border-info border-2 p-3'>
                <h2 className='text-center'>Список пользователей</h2>

            </div>
        </div>
    </div>
  )
};

export default App
