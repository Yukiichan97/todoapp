import React, { useState } from 'react';
import Stats from './components/Stats';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import LoadingSpinner from './components/common/LoadingSpinner';
import ErrorMessage from './components/common/ErrorMessage';
import { useTasks } from './hooks/useTasks';

const App = () => {
    const [showAddForm, setShowAddForm] = useState(false);
    const {
        tasks,
        loading,
        error,
        loadTasks,
        addTask,
        toggleTaskComplete,
        removeTask,
        clearError
    } = useTasks();

    const handleAddTask = async (taskData) => {
        await addTask(taskData);
        setShowAddForm(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
            <div className="max-w-4xl mx-auto">

                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">Todo App</h1>
                    <p className="text-gray-600">Quản lý công việc với API Integration</p>
                </div>


                <Stats tasks={tasks} />


                <TaskForm
                    showForm={showAddForm}
                    onToggleForm={() => setShowAddForm(!showAddForm)}
                    onSubmit={handleAddTask}
                    loading={loading}
                />


                <ErrorMessage error={error} onClose={clearError} />

                <LoadingSpinner loading={loading} />

                <TaskList
                    tasks={tasks}
                    loading={loading}
                    onToggleComplete={toggleTaskComplete}
                    onDeleteTask={removeTask}
                />

                <div className="text-center mt-6">
                    <button
                        onClick={loadTasks}
                        disabled={loading}
                        className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                        Tải lại danh sách
                    </button>
                </div>
            </div>
        </div>
    );
};

export default App;
