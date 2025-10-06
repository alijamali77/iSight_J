import React from 'react';

const ServerError = () => {
    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('/images/500.jpg')` }}
        >
            <a
                href="/admin/dashboard"
                className="text-2xl underline text-red-500 transition-colors"
            >
                Return to Dashboard
            </a>
        </div>
    );
};

export default ServerError;