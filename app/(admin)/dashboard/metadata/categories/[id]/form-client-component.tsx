// app/(admin)/dashboard/metadata/categories/[id]/form-client-component.tsx

'use client';

import React, { useActionState, useState } from 'react';
import Image from 'next/image';
import { useFormState, useFormStatus } from 'react-dom';
import { updateCategory, FormState } from './actions';
import { useRouter } from 'next/navigation';

type Category = {
    category_id: number;
    category_name: string;
    category_slug: string | null;
    category_imgUrl: string | null;
};

const initialState: FormState = {
    error: null,
};

function SubmitButton({ isDirty }: { isDirty: boolean }) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={!isDirty || pending}
            className={`py-2 px-4 rounded flex items-center justify-center ${isDirty ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400 cursor-not-allowed'} text-white`}
        >
            {pending && (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            )}
            {pending ? 'Updating...' : 'Update Category'}
        </button>
    );
}

export default function AdminEditForm({ category }: { category: Category }) {
    const [state, formAction] = useActionState<FormState, FormData>(updateCategory, initialState);
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: category.category_name,
        slug: category.category_slug || '',
        imageUrl: category.category_imgUrl || '',
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const isDirty =
        formData.name !== category.category_name ||
        formData.slug !== (category.category_slug || '') ||
        formData.imageUrl !== (category.category_imgUrl || '');

    const handleCancel = () => {
        router.push('/dashboard/metadata/categories');
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <form action={formAction} className="space-y-4">
                {state?.error && <div className="text-red-500">{state.error}</div>}

                <input type="hidden" name="id" value={category.category_id} />

                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Category Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                    />
                </div>
                <div>
                    <label htmlFor="slug" className="block text-sm font-medium text-gray-700">Slug</label>
                    <input
                        type="text"
                        id="slug"
                        name="slug"
                        value={formData.slug}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                    />
                </div>
                <div>
                    <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">Image URL</label>
                    <input
                        type="text"
                        id="imageUrl"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleInputChange}
                        className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                    />
                </div>
                {category.category_imgUrl && (
                    <div className="flex items-center space-x-4">
                        <p className="text-sm font-medium text-gray-700">Current Image:</p>
                        <Image
                            src={category.category_imgUrl.trim()}
                            alt={category.category_name}
                            width={100}
                            height={100}
                            className="rounded-full"
                        />
                    </div>
                )}
                <div className="flex justify-end space-x-2">
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="py-2 px-4 rounded bg-red-500 hover:bg-red-600 text-white"
                    >
                        Cancel
                    </button>
                    <SubmitButton isDirty={isDirty} />
                </div>
            </form>
        </div>
    );
}