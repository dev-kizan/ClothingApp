// app/(admin)/dashboard/metadata/colors/[id]/client-form.tsx

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { updateColorAction } from './actions';

type Color = {
    color_id: number;
    color_name: string;
    hex_code: string;
};

export default function ClientEditColorForm({ color }: { color: Color }) {
    const [colorName, setColorName] = useState(color.color_name);
    const [hexCode, setHexCode] = useState(color.hex_code);
    const [isChanged, setIsChanged] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const hasChanges = colorName !== color.color_name || hexCode !== color.hex_code;
        setIsChanged(hasChanges);
    }, [colorName, hexCode, color]);

    const handleUpdate = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);

        const formData = new FormData(event.currentTarget);
        await updateColorAction(formData);

        // Optional: Reset loading and navigate after successful update
        setLoading(false);
        router.push('/dashboard/metadata/colors');
    };

    const handleCancel = () => {
        router.push('/dashboard/metadata/colors');
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <form onSubmit={handleUpdate} className="space-y-4">
                <input type="hidden" name="color_id" defaultValue={color.color_id} />

                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Color Name</label>
                    <input
                        type="text"
                        id="name"
                        name="color_name"
                        value={colorName}
                        onChange={(e) => setColorName(e.target.value)}
                        className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        disabled={loading}
                    />
                </div>
                <div>
                    <label htmlFor="hexCode" className="block text-sm font-medium text-gray-700">Hex Code</label>
                    <input
                        type="text"
                        id="hexCode"
                        name="hex_code"
                        value={hexCode}
                        onChange={(e) => setHexCode(e.target.value)}
                        className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                        disabled={loading}
                    />
                </div>
                <div className="flex justify-end space-x-2">
                    {/* Separate Cancel Button */}
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="py-2 px-4 rounded bg-gray-400 hover:bg-gray-500 text-white"
                        disabled={loading}
                    >
                        Cancel
                    </button>
                    {/* Separate Update Button */}
                    <button
                        type="submit"
                        className={`py-2 px-4 rounded flex items-center justify-center ${isChanged ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400 cursor-not-allowed'
                            } text-white`}
                        disabled={loading || !isChanged}
                    >
                        {loading && (
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        )}
                        {loading ? 'Updating...' : 'Update color'}
                    </button>
                </div>
            </form>
        </div>
    );
}