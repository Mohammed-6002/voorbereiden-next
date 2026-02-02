// UITLEG:
// Button component.
//
// GEBRUIK:
// <Button variant="primary">Klik</Button>

import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger'
}

export const Button = ({ variant = 'primary', ...props }: ButtonProps) => {
  const style =
    variant === 'primary'
      ? 'bg-blue-500 text-white'
      : 'bg-red-500 text-white'

  return <button className={`px-4 py-2 rounded ${style}`} {...props} />
}
