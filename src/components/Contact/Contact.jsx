import css from './Contact.module.css';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contacts/operations';
import toast from 'react-hot-toast';

const Contact = ({ contact: { id, name, number } }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteContact(id))
      .unwrap()
      .then(() => {
        toast.success('Kişi başarıyla silindi! 🗑️');
      })
      .catch(() => {
        toast.error('Silme işlemi başarısız oldu! ❌');
      });
  };

  return (
    <div className={css.container}>
      
      <p className={css.text}>
        {name}: {number}
      </p>

      {/* 🌟 Delete butonunun stilini bağladık */}
      <button className={css.button} type="button" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};

export default Contact;

