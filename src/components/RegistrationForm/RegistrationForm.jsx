import css from './RegistrationForm.module.css';
import { useDispatch } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { register } from '../../redux/auth/operations';
import toast from 'react-hot-toast';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().required('Zorunlu alan'),
  email: Yup.string()
    .email('Geçersiz e-posta')
    .required('Zorunlu alan'),
  password: Yup.string()
    .min(6, 'En az 6 karakter')
    .required('Zorunlu alan'),
});

const RegistrationForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(register(values))
      .unwrap()
      .then(() => {
        toast.success('Hesap başarıyla oluşturuldu!');
        actions.resetForm();
      })
      .catch(() => {
        toast.error('Kayıt işlemi başarısız! E-posta kullanımda olabilir. ❌');
      });
  };

  return (
    <Formik
      initialValues={{
        name: '',
        email: '',
        password: '',
      }}
      validationSchema={RegisterSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label className={css.label}>
          Name
          <Field
            className={css.input}
            type="text"
            name="name"
          />
          <ErrorMessage
            name="name"
            component="div"
            style={{ color: 'red' }}
          />
        </label>

        <label className={css.label}>
          Email
          <Field
            className={css.input}
            type="email"
            name="email"
          />
          <ErrorMessage
            name="email"
            component="div"
            style={{ color: 'red' }}
          />
        </label>

        <label className={css.label}>
          Password
          <Field
            className={css.input}
            type="password"
            name="password"
          />
          <ErrorMessage
            name="password"
            component="div"
            style={{ color: 'red' }}
          />
        </label>

        <button
          type="submit"
          className={css.buttonSubmit}
        >
          Register
        </button>
      </Form>
    </Formik>
  );
};

export default RegistrationForm;
