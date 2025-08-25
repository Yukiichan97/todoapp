import React from 'react';
import { X } from 'lucide-react';

const ErrorMessage = ({ error, onClose }) => {
    if (!error) return null;

    return (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            <div className="flex justify-between items-center">
                <div>
                    <strong>Lỗi:</strong> {error}
                </div>
                <button
                    onClick={onClose}
                    className="text-red-500 hover:text-red-700 ml-4"
                >
                    <X size={18} />
                </button>
            </div>
        </div>
    );
};

export default ErrorMessage;