import React, { useEffect } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { isAuthenticated, loginUser } from '../../utils/auth';
import { loadCartForEmail } from '../../utils/cartStorage';
import { useDispatch } from 'react-redux';
import { setCart } from '../../store/actions';
import './Auth.css';

const nameRegex = /^[A-Za-zА-Яа-яЁёЇїІіЄєҐґ'\s-]{1,30}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const schema = Yup.object().shape({
  firstName: Yup.string()
    .required('First name is required')
    .matches(nameRegex, 'Only letters, spaces, hyphens and apostrophes allowed')
    .max(30, 'Max length is 30 characters'),
  email: Yup.string().required('Email is required').matches(emailRegex, 'Email is incorrect'),
  password: Yup.string().required('Password is required').min(6, 'Password must be at least 6 characters'),
  confirm: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm password')
});

function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isAuthenticated()) navigate('/', { replace: true });
  }, [navigate]);

  return (
    <section className="auth container">
      <h1>Реєстрація</h1>
      <p>Створіть акаунт</p>

      <Formik
        initialValues={{ firstName: '', email: '', password: '', confirm: '' }}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
          setSubmitting(true);
          // mock registration success
          loginUser(values.email);
          // load any saved cart for this user
          try {
            const saved = loadCartForEmail(values.email);
            dispatch(setCart(saved || { items: {} }));
          } catch (e) {}
          navigate('/', { replace: true });
        }}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className="auth__form">
            <div className="auth__field">
              <label>Імʼя</label>
              <Field name="firstName" placeholder="Імʼя" />
              {touched.firstName && errors.firstName && <div className="auth__error">{errors.firstName}</div>}
            </div>

            <div className="auth__field">
              <label>Email</label>
              <Field name="email" type="email" placeholder="you@mail.com" />
              {touched.email && errors.email && <div className="auth__error">{errors.email}</div>}
            </div>

            <div className="auth__field">
              <label>Password</label>
              <Field name="password" type="password" placeholder="••••••" />
              {touched.password && errors.password && <div className="auth__error">{errors.password}</div>}
            </div>

            <div className="auth__field">
              <label>Confirm Password</label>
              <Field name="confirm" type="password" placeholder="••••••" />
              {touched.confirm && errors.confirm && <div className="auth__error">{errors.confirm}</div>}
            </div>

            <div style={{display:'flex', gap:'.5rem', alignItems:'center'}}>
              <button type="submit" className="btn btn--primary" disabled={isSubmitting}>Зареєструватися</button>
              <Link to="/login" className="btn btn--outline" style={{textDecoration:'none'}}>Вхід</Link>
            </div>
          </Form>
        )}
      </Formik>
    </section>
  );
}

export default Register;
