import React from 'react';

export const TelegramIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701-.331 4.956c.486 0 .7-.223.973-.486l2.335-2.27 4.857 3.588c.895.493 1.538.24 1.761-.83l3.185-15.008c.326-1.307-.5-1.901-1.358-1.517z" />
  </svg>
);
