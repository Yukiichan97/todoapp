import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';

const TaskForm = ({ showForm, onToggleForm, onSubmit, loading }) => {
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        await onSubmit({
            title: newTaskTitle.trim(),
            description: newTaskDescription.trim() || ''
        });

        setNewTaskTitle('');
        setNewTaskDescription('');
    };

    const handleCancel = () => {
        setNewTaskTitle('');
        setNewTaskDescription('');
        onToggleForm();
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-800">Thêm công việc mới</h2>
                <button
                    onClick={onToggleForm}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus size={20} />
                    {showForm ? 'Ẩn' : 'Thêm công việc'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tiêu đề công việc *
                        </label>
                        <input
                            type="text"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            placeholder="Nhập tiêu đề công việc..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            disabled={loading}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Mô tả công việc
                        </label>
                        <textarea
                            value={newTaskDescription}
                            onChange={(e) => setNewTaskDescription(e.target.value)}
                            placeholder="Nhập mô tả công việc..."
                            rows={3}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                            disabled={loading}
                        />
                    </div>

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={loading || !newTaskTitle.trim()}
                            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                        >
                            <Check size={18} />
                            Tạo công việc
                        </button>
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={loading}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition-colors"
                        >
                            Hủy
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default TaskForm;