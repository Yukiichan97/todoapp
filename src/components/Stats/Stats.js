import React from 'react';

const Stats = ({ tasks }) => {
    const completedCount = tasks.filter(task => task.complete).length;
    const totalCount = tasks.length;
    const pendingCount = totalCount - completedCount;

    return (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                    <div className="text-2xl font-bold text-blue-600">{totalCount}</div>
                    <div className="text-sm text-gray-600">Tổng công việc</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-green-600">{completedCount}</div>
                    <div className="text-sm text-gray-600">Đã hoàn thành</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-orange-600">{pendingCount}</div>
                    <div className="text-sm text-gray-600">Chưa hoàn thành</div>
                </div>
            </div>
        </div>
    );
};

export default Stats;