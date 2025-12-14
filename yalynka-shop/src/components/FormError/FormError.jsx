import React from 'react';
import './FormError.css';

/*
  Props:
    errors: object from Formik (field -> message)
    touched: object from Formik (field -> bool)
    submitCount: number from Formik
*/
function FormError({ errors = {}, touched = {}, submitCount = 0 }) {
  const showAll = submitCount > 0;
  const fields = Object.keys(errors);
  if (fields.length === 0) return null;
  return (
    <div className="form-error">
      <ul>
        {fields.map(f => {
          const shouldShow = showAll || touched[f];
          if (!shouldShow) return null;
          return <li key={f}><strong>{prettyField(f)}:</strong> {errors[f]}</li>;
        })}
      </ul>
    </div>
  );
}

function prettyField(name) {
  // simple prettifier for labels
  switch (name) {
    case 'firstName': return 'Імʼя';
    case 'lastName': return 'Прізвище';
    case 'email': return 'Email';
    case 'phone': return 'Телефон';
    case 'address': return 'Адреса';
    case 'postalCode': return 'Поштовий індекс';
    default: return name;
  }
}

export default FormError;
