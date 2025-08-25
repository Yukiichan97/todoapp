import React from 'react';
import { Check, X } from 'lucide-react';

const TaskItem = ({ task, onToggleComplete, onDeleteTask, loading }) => {
    return (
        <div className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-4">

                <button
                    onClick={() => onToggleComplete(task.id, task.complete)}
                    disabled={task.isUpdating || loading}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        task.complete
                            ? 'bg-green-500 border-green-500 text-white'
                            : 'border-gray-300 hover:border-green-400'
                    } ${task.isUpdating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {task.isUpdating ? (
                        <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        task.complete && <Check size={16} />
                    )}
                </button>


                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <h3 className={`text-lg font-medium ${task.complete ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                                {task.title}
                            </h3>
                            {task.description && (
                                <p className={`text-sm mt-1 ${task.complete ? 'line-through text-gray-400' : 'text-gray-600'}`}>
                                    {task.description}
                                </p>
                            )}
                        </div>
                        <button
                            onClick={() => onDeleteTask(task.id)}
                            disabled={loading}
                            className="text-red-600 hover:text-red-700 disabled:text-gray-400 p-1"
                            title="Xóa công việc"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>
            </div>


            <div className="ml-10 mt-2 text-xs text-gray-400">
                ID: {task.id} | Trạng thái: {task.complete ? 'Hoàn thành' : 'Chưa hoàn thành'}
            </div>
        </div>
    );
};

export default TaskItem;