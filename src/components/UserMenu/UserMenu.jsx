import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../../redux/auth/selectors';
import { logOut } from '../../redux/auth/operations';
import toast from 'react-hot-toast';
import css from './UserMenu.module.css';

const UserMenu = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);

  const handleLogOut = () => {
    dispatch(logOut())
      .unwrap()
      .then(() => {
        toast.success('Başarıyla çıkış yapıldı! 👋');
      })
      .catch(() => {
        toast.error('Çıkış yapılırken bir hata oluştu! ❌');
      });
  };

  return (
    
    <div className={css.container}>
      <p className={css.text}>
        Welcome, <span className={css.username}>{user.name}</span>
      </p>
      <button className={css.button} type="button" onClick={handleLogOut}>
        Logout
      </button>
    </div>
  );
};

export default UserMenu;

