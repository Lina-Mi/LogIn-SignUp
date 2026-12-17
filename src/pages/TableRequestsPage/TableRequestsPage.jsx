import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../components';
import { getRequests } from '../../api/requestsApi';
import styles from './TableRequestsPage.module.css';

export const TableRequestsPage = () => {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    getRequests()
      .then((data) => setRequests(data))
      .catch(() => {
        localStorage.removeItem('token');
        navigate('/login');
      });
  }, [navigate]);

  return (
    <div className={styles.content}>
    <Header title="Заявки с формы" />
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Дата отправки</th>
            <th>ФИО</th>
            <th>Телефон</th>
            <th>Проблема</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr key={request._id}>
              <td>{new Date(request.createdAt).toLocaleString('ru-RU')}</td>
              <td>{request.fullName}</td>
              <td>{request.phone}</td>
              <td>{request.problem}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
};