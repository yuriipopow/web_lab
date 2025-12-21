import React, { useEffect } from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import { isAuthenticated, loginUser } from '../../utils/auth';
import { loadCartForEmail } from '../../utils/cartStorage';
import { useDispatch } from 'react-redux';
import { setCart } from '../../store/actions';
import './Auth.css';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const schema = Yup.object().shape({
  email: Yup.string().required('Email is required').matches(emailRegex, 'Email is incorrect'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters')
});

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isAuthenticated()) navigate('/', { replace: true });
  }, [navigate]);

  return (
    <section className="auth container">
      <h1>Вхід</h1>
      <p>Введіть ваш email та пароль</p>

      <Formik
        initialValues={{ email: '', password: '' }}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
            setSubmitting(true);
            // mock authentication success
            loginUser(values.email);
            // load cart for this user (if exists) into store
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
              <label>Email</label>
              <Field name="email" type="email" placeholder="you@mail.com" />
              {touched.email && errors.email && <div className="auth__error">{errors.email}</div>}
            </div>

            <div className="auth__field">
              <label>Password</label>
              <Field name="password" type="password" placeholder="••••••" />
              {touched.password && errors.password && <div className="auth__error">{errors.password}</div>}
            </div>

            <div style={{display:'flex', gap:'.5rem', alignItems:'center'}}>
              <button type="submit" className="btn btn--primary" disabled={isSubmitting}>Увійти</button>
              <Link to="/register" className="btn btn--outline" style={{textDecoration:'none'}}>Реєстрація</Link>
            </div>
          </Form>
        )}
      </Formik>
    </section>
  );
}

export default Login;
