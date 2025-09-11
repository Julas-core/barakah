'use client';

import React from 'react';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
  className?: string;
}

const Form: React.FC<FormProps> = ({ children, className = '', ...props }) => {
  // Islamic minimalism: Clean form structure with purposeful spacing
  return (
    <form className={`space-y-6 ${className}`} {...props}>
      {children}
    </form>
  );
};

interface FormFieldProps {
  label: string;
  id: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

const FormField: React.FC<FormFieldProps> = ({ 
  label, 
  id, 
  children, 
  required = false,
  className = '' 
}) => {
  // Islamic minimalism: Clear labeling and mindful organization
  return (
    <div className={`flex flex-col ${className}`}>
      <label htmlFor={id} className="text-light-text mb-2 font-medium">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

const Input: React.FC<InputProps> = ({ className = '', ...props }) => {
  // Islamic minimalism: Clean input fields with subtle focus states
  return (
    <input
      className={`bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-light-text focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent transition-all duration-200 focus-mindful ${className}`}
      {...props}
    />
  );
};

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

const Textarea: React.FC<TextareaProps> = ({ className = '', ...props }) => {
  // Islamic minimalism: Ample space for thoughtful input
  return (
    <textarea
      className={`bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-light-text focus:outline-none focus:ring-2 focus:ring-primary-green focus:border-transparent transition-all duration-200 min-h-[120px] focus-mindful ${className}`}
      {...props}
    />
  );
};

Form.Field = FormField;
Form.Input = Input;
Form.Textarea = Textarea;

export default Form;