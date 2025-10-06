import React from 'react';

const Forbidden = () => {
    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('/images/403.jpg')` }}
        >
            <a
                href="/"
                className="text-2xl underline text-red-500 transition-colors"
                style={{ transform: 'translateY(-60px)' }}
            >
                Return to Login Page
            </a>
        </div>
    );
};

export default Forbidden;