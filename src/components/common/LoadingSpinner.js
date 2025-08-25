import React from 'react';

const LoadingSpinner = ({ loading }) => {
    if (!loading) return null;

    return (
        <div className="flex justify-center items-center py-4 mb-6">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="ml-3 text-gray-600">Đang xử lý...</span>
        </div>
    );
};

export default LoadingSpinner;