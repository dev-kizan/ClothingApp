// app/admin/dashboard/page.tsx
import React from 'react';

// This is a dummy function to simulate fetching data for the dashboard.
async function getDashboardData() {
    // In a real application, you would fetch data from your database or an internal API.
    const data = {
        totalProducts: 154,
        newOrders: 7,
        pendingReviews: 12,
    };

    // Simulate a network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return data;
}

export default async function AdminDashboardPage() {
    const data = await getDashboardData();

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Admin Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700">Total Products</h2>
                    <p className="text-4xl font-bold text-gray-900 mt-2">{data.totalProducts}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700">New Orders</h2>
                    <p className="text-4xl font-bold text-gray-900 mt-2">{data.newOrders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold text-gray-700">Pending Reviews</h2>
                    <p className="text-4xl font-bold text-gray-900 mt-2">{data.pendingReviews}</p>
                </div>
            </div>
            <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl text-black font-semibold mb-4">Recent Activity</h2>
                {/* You could list recent orders, product updates, or user signups here */}
                <p className="text-gray-600">No new activity to display.</p>
            </div>
        </div>
    );
}