// app/(admin)/dashboard/metadata/categories/create/create-form.tsx

'use client';

import { createCategory } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react'; // Import useState hook
import { useRouter } from 'next/navigation'; // Import useRouter hook

export function CreateCategoryForm() {
    const [loading, setLoading] = useState(false); // State to track loading status
    const router = useRouter(); // Initialize router

    const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault(); // Prevent default form submission
        setLoading(true); // Set loading to true at the start of submission

        // Use a FormData object to capture form data
        const formData = new FormData(event.currentTarget);

        try {
            await createCategory(formData);
        } catch (error) {
            console.error('Failed to create category:', error);
            // Handle error, e.g., show a toast notification
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        router.push('/dashboard/metadata/categories');
    };

    return (
        <form className="space-y-4" onSubmit={handleFormSubmit}>
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Category Name</label>
                <Input
                    type="text"
                    id="name"
                    name="name"
                    className="mt-1 block w-full text-black p-2"
                    required
                    disabled={loading}
                />
            </div>
            <div>
                <label htmlFor="slug" className="block text-sm font-medium text-gray-700">Slug</label>
                <Input
                    type="text"
                    id="slug"
                    name="slug"
                    className="mt-1 block w-full text-black p-2"
                    disabled={loading}
                />
            </div>
            <div>
                <label htmlFor="category_imgUrl" className="block text-sm font-medium text-gray-700">Thumbnail URL</label>
                <Input
                    type="text"
                    id="category_imgUrl"
                    name="category_imgUrl"
                    className="mt-1 block w-full text-black p-2"
                    disabled={loading}
                />
            </div>
            <div className="flex justify-end gap-2">
                <Button
                    type="button"
                    onClick={handleCancel}
                    variant="outline"
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    className="bg-green-500 text-white hover:bg-green-600"
                    disabled={loading}
                >
                    {loading && (
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    )}
                    {loading ? 'Creating...' : 'Create Category'}
                </Button>
            </div>
        </form>
    );
}