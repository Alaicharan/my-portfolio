import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 text-center">
      <p>© 2025 John Doe | 
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="ml-2 text-indigo-400 hover:underline">LinkedIn</a> | 
        <a href="https://github.com/yourprofile" target="_blank" rel="noreferrer" className="ml-2 text-indigo-400 hover:underline">GitHub</a>
      </p>
    </footer>
  );
}
