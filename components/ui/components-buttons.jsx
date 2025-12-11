// PLR DRIVE - Button Components
// Modern, accessible button components using brand colors

import React from 'react';

// Primary CTA Button - Electric Blue
export function ButtonPrimary({ children, onClick, className = '', ...props }) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        px-6 py-3
        bg-brand-blue text-white
        font-semibold text-base
        rounded-button
        transition-all duration-200
        hover:bg-brand-blue-600 hover:shadow-card-hover
        active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

// Secondary Button - Navy Outline
export function ButtonSecondary({ children, onClick, className = '', ...props }) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        px-6 py-3
        bg-transparent text-brand-navy
        font-semibold text-base
        border-2 border-brand-navy
        rounded-button
        transition-all duration-200
        hover:bg-brand-navy hover:text-white hover:shadow-card-hover
        active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-brand-navy focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

// Ghost Button - Minimal style
export function ButtonGhost({ children, onClick, className = '', ...props }) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        px-6 py-3
        bg-transparent text-brand-blue
        font-medium text-base
        rounded-button
        transition-all duration-200
        hover:bg-brand-blue-50
        active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

// Small Button - For compact spaces
export function ButtonSmall({ children, onClick, className = '', variant = 'primary', ...props }) {
  const variants = {
    primary: 'bg-brand-blue text-white hover:bg-brand-blue-600',
    secondary: 'bg-transparent text-brand-navy border-2 border-brand-navy hover:bg-brand-navy hover:text-white',
    ghost: 'bg-transparent text-brand-blue hover:bg-brand-blue-50',
  };

  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center justify-center
        px-4 py-2
        font-medium text-sm
        rounded-button
        transition-all duration-200
        active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}

// Usage Examples:
export function ButtonExamples() {
  return (
    <div className="space-y-4 p-8">
      <h2 className="text-h2 text-brand-navy mb-6">PLR DRIVE Buttons</h2>
      
      {/* Primary Buttons */}
      <div className="space-x-4">
        <ButtonPrimary>Get Started</ButtonPrimary>
        <ButtonPrimary disabled>Disabled State</ButtonPrimary>
      </div>

      {/* Secondary Buttons */}
      <div className="space-x-4">
        <ButtonSecondary>Learn More</ButtonSecondary>
        <ButtonSecondary disabled>Disabled State</ButtonSecondary>
      </div>

      {/* Ghost Buttons */}
      <div className="space-x-4">
        <ButtonGhost>View Details</ButtonGhost>
        <ButtonGhost disabled>Disabled State</ButtonGhost>
      </div>

      {/* Small Buttons */}
      <div className="space-x-4">
        <ButtonSmall variant="primary">Add to Cart</ButtonSmall>
        <ButtonSmall variant="secondary">Preview</ButtonSmall>
        <ButtonSmall variant="ghost">Learn More</ButtonSmall>
      </div>
    </div>
  );
}
