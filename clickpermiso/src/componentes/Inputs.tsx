import React, { useState } from 'react';

interface InputsProps {
  label: string;
  type: string;
  name: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  regex?: RegExp;
  mensajeError?: string;
  placeholder?: string;
}

const Inputs: React.FC<InputsProps> = ({ 
  label, 
  type, 
  name, 
  value, 
  onChange, 
  regex, 
  mensajeError,
  placeholder 
}) => {
  const [error, setError] = useState(false);

  const handleBlur = () => {
    if (regex && value) {
      if (!regex.test(String(value))) {
        setError(true);
      } else {
        setError(false);
      }
    }
  };

  const handleChangeInternal = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(false);
    onChange(e);
  };

  return (
    <div className="grupo-input">
      <label className="etiqueta">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={handleChangeInternal}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={error ? 'input-error' : 'input-normal'}
      />
      {error && <span className="mensaje-error">{mensajeError}</span>}
    </div>
  );
};

export default Inputs;