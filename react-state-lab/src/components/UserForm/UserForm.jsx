import { useState } from 'react';
import './UserForm.css';

function UserForm() {
  // Спосіб 1: Один об'єкт для всієї форми (рекомендований)
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    groupCode: '',
    email: ''
  });

  // Обробник змін для всіх полів
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,  // зберігаємо інші поля
      [name]: value // оновлюємо конкретне поле
    });
  };

  return (
    <div className="user-form-container">
      <h2>Реєстраційна форма</h2>
      
      <form className="user-form">
        <div className="form-group">
          <label htmlFor="name">Ім'я:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Введіть ваше ім'я"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="surname">Прізвище:</label>
          <input
            type="text"
            id="surname"
            name="surname"
            value={formData.surname}
            onChange={handleChange}
            placeholder="Введіть ваше прізвище"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="groupCode">Код групи:</label>
          <input
            type="text"
            id="groupCode"
            name="groupCode"
            value={formData.groupCode}
            onChange={handleChange}
            placeholder="Наприклад: ІП-21"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Електронна пошта:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="example@mail.com"
            required
          />
        </div>
      </form>

      {/* Відображення введених даних */}
      <div className="user-data-display">
        <h3>Введені дані:</h3>
        {formData.name || formData.surname || formData.groupCode || formData.email ? (
          <ul className="data-list">
            <li><strong>Ім'я:</strong> {formData.name || '—'}</li>
            <li><strong>Прізвище:</strong> {formData.surname || '—'}</li>
            <li><strong>Код групи:</strong> {formData.groupCode || '—'}</li>
            <li><strong>Email:</strong> {formData.email || '—'}</li>
          </ul>
        ) : (
          <p className="no-data">Дані ще не введено</p>
        )}
      </div>
    </div>
  );
}

export default UserForm;