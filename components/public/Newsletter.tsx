// components/public/Newsletter.tsx
import React from 'react';

export default function Newsletter() {
    return (
        <div className="py-24 px-2 mt-6">
            <div className="container max-md:px-16">
                <div className="flex justify-center">
                    <div className="flex flex-col justify-center items-center md:max-w[40vw] text-center gap-4 space-y-4">
                        <h1 className="text-2xl md:text-3xl font-bold">OUR NEWEST PRODUCTS STRAIGHT TO YOUR INBOX.</h1>
                        <h3 className="text-base md:text-lg text-gray-700 max-w-lg">
                            Be the first to know about our products, limited-time offers, community events, and more.
                        </h3>
                        <div className="flex flex-col sm:flex-row w-full space-y-4 sm:space-y-0 sm:space-x-4 max-w-xl">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}