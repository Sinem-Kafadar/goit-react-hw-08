import css from './LoginForm.module.css';
import { useDispatch } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { logIn } from '../../redux/auth/operations';
import toast from 'react-hot-toast';

const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Geçersiz e-posta')
    .required('Zorunlu alan'),
  password: Yup.string()
    .min(6, 'En az 6 karakter')
    .required('Zorunlu alan'),
});

const LoginForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(logIn(values))
      .unwrap()
      .then(() => {
        toast.success('Başarıyla giriş yapıldı! ');
        actions.resetForm();
      })
      .catch(() => {
        toast.error('Giriş bilgileri hatalı! ❌');
      });
  };

  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={LoginSchema}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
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
          Log In
        </button>
      </Form>
    </Formik>
  );
};

export default LoginForm;