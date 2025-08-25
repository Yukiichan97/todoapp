import React from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ tasks, loading, onToggleComplete, onDeleteTask }) => {
    return (
        <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b">
                <h2 className="text-xl font-semibold text-gray-800">Danh sách công việc</h2>
            </div>

            {tasks.length === 0 && !loading ? (
                <div className="p-8 text-center text-gray-500">
                    <p className="text-lg">Chưa có công việc nào</p>
                    <p className="text-sm mt-2">Hãy thêm công việc mới phía trên!</p>
                </div>
            ) : (
                <div className="divide-y divide-gray-200">
                    {tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggleComplete={onToggleComplete}
                            onDeleteTask={onDeleteTask}
                            loading={loading}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TaskList;