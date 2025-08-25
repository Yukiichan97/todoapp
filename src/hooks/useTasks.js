import { useState, useEffect } from 'react';
import { getTasks, createTask, deleteTask, updateTaskStatus } from '../api/tasks.api';

export const useTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadTasks = async () => {
        setLoading(true);
        setError(null);
        try {
            const tasksData = await getTasks();
            const sortedTasks = tasksData.sort((a, b) => a.id - b.id);
            setTasks(sortedTasks);
        } catch (err) {
            setError('Không thể tải danh sách công việc');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const addTask = async (taskData) => {
        setLoading(true);
        setError(null);
        try {
            await createTask(taskData);
            await loadTasks();
        } catch (err) {
            setError('Không thể thêm công việc mới');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const toggleTaskComplete = async (id, currentStatus) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === id ? { ...task, isUpdating: true } : task
            )
        );

        try {
            await updateTaskStatus(id, !currentStatus);
            setTasks(prevTasks =>
                prevTasks.map(task =>
                    task.id === id
                        ? { ...task, complete: !currentStatus, isUpdating: false }
                        : task
                )
            );
            setError(null);
        } catch (err) {
            setTasks(prevTasks =>
                prevTasks.map(task =>
                    task.id === id ? { ...task, isUpdating: false } : task
                )
            );
            setError('Không thể cập nhật trạng thái công việc');
            console.error(err);
        }
    };

    const removeTask = async (id) => {
        if (!window.confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
            return;
        }

        setLoading(true);
        setError(null);
        try {
            await deleteTask(id);
            setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
        } catch (err) {
            setError('Không thể xóa công việc');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    return {
        tasks,
        loading,
        error,
        loadTasks,
        addTask,
        toggleTaskComplete,
        removeTask,
        clearError: () => setError(null)
    };
};