
import toast from 'react-hot-toast';

const handleSubmit = (values, actions) => {
  dispatch(addContact(values))
    .unwrap() // Thunk sonucunu yakalamak için unwrap kullanıyoruz
    .then(() => toast.success('Kişi başarıyla eklendi! ✨'))
    .catch(() => toast.error('Bir hata oluştu!'));
};

export default ContactForm;
