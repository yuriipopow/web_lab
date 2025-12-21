import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import './Checkout.css';
import FormError from '../../components/FormError/FormError';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { clearCart } from '../../store/actions';
import { loadLastOrderForCurrentUser, saveLastOrderForCurrentUser } from '../../utils/cartStorage';
import { getUserEmail } from '../../utils/auth';

function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // try load last order for current user to prefill form
  const last = loadLastOrderForCurrentUser();
  const initialValues = last && last.values ? {
    firstName: last.values.firstName || '',
    lastName: last.values.lastName || '',
    email: last.values.email || getUserEmail() || '',
    phone: last.values.phone || '',
    address: last.values.address || '',
    postalCode: last.values.postalCode || ''
  } : {
    firstName: '',
    lastName: '',
    email: getUserEmail() || '',
    phone: '', // will validate as number
    address: '',
    postalCode: ''
  };

  const nameRegex = /^[A-Za-zА-Яа-яЁёЇїІіЄєҐґ'\s-]{1,30}$/;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const schema = Yup.object().shape({
    firstName: Yup.string()
      .required('First name is required')
      .matches(nameRegex, 'Only letters, spaces, hyphens and apostrophes allowed; max 30 chars')
      .max(30, 'Max length is 30 characters'),
    lastName: Yup.string()
      .required('Last name is required')
      .matches(nameRegex, 'Only letters, spaces, hyphens and apostrophes allowed; max 30 chars')
      .max(30, 'Max length is 30 characters'),
    email: Yup.string()
      .required('Email is required')
      .matches(emailRegex, 'Email is incorrect'),
    phone: Yup.number()
      .typeError('Phone must contain digits only (no spaces or symbols)')
      .required('Phone is required')
      .test('len', 'Phone must be between 9 and 15 digits', val => {
        if (val == null) return false;
        const s = String(val);
        return s.length >= 9 && s.length <= 15;
      }),
    address: Yup.string()
      .required('Address is required')
      .min(10, 'Address is too short (min 10 characters)')
      .max(200, 'Address is too long (max 200 characters)'),
    postalCode: Yup.string()
      .required('Postal code is required')
      .matches(/^\d{5}$/, 'Postal code must be 5 digits')
  });

  return (
    <section className="checkout container">
      <h1>Оформлення замовлення</h1>
      <p>Будь ласка, заповніть форму для завершення покупки.</p>

      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting }) => {
          setSubmitting(true);
          // create a simple order id
          const orderId = `ORD-${Date.now().toString(36).toUpperCase().slice(-6)}`;
          // save last order for this user
          try {
            const who = getUserEmail() || values.email;
            saveLastOrderForCurrentUser({ orderId, values, when: Date.now(), by: who });
          } catch (e) {
            console.error('saveLastOrder error', e);
          }
          // clear cart
          dispatch(clearCart());
          // navigate to success with state
          navigate('/success', { state: { orderId, values } });
        }}
      >
        {({ errors, touched, submitCount, isSubmitting }) => (
          <Form className="checkout__form">
            <FormError errors={errors} touched={touched} submitCount={submitCount} />
            <div className="form-grid">
              <label>
                Імʼя
                <Field name="firstName" placeholder="Імʼя" />
              </label>
              <label>
                Прізвище
                <Field name="lastName" placeholder="Прізвище" />
              </label>
              <label>
                Email
                <Field name="email" type="email" placeholder="example@mail.com" />
              </label>
              <label>
                Телефон
                <Field name="phone" type="number" placeholder="380XXXXXXXXX" />
              </label>
              <label className="full">
                Адреса
                <Field name="address" as="textarea" placeholder="Вулиця, будинок, квартира" />
              </label>
              <label>
                Поштовий індекс
                <Field name="postalCode" placeholder="XXXXX" />
              </label>
            </div>

            <div className="checkout__actions">
              <button type="submit" className="btn btn--primary" disabled={isSubmitting}>Підтвердити замовлення</button>
            </div>
          </Form>
        )}
      </Formik>
    </section>
  );
}

export default Checkout;
