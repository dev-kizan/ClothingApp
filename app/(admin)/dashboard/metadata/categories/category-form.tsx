// app/(admin)/dashboard/metadata/categories/category-form.tsx

// app/(admin)/dashboard/metadata/categories/category-form.tsx

'use client';

import { useState } from 'react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { deleteCategory } from './actions';

type DeleteCategoryFormProps = {
    categoryId: number;
    categoryName: string;
};

export function DeleteCategoryForm({ categoryId, categoryName }: DeleteCategoryFormProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false); // Add loading state

    const handleDelete = async () => {
        setLoading(true); // Set loading to true when the action starts

        // Call the server action to delete the category
        const result = await deleteCategory(categoryId);

        if (result.success) {
            console.log('Category deleted successfully!');
            // The row will be removed from the table after revalidation
            setOpen(false); // Close the dialog on success
        } else {
            console.error(result.message);
            // Optionally, show a toast or notification to the user
        }

        setLoading(false); // Set loading to false when the action completes
    };

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger asChild>
                <button
                    className="text-red-600 hover:text-red-900"
                    disabled={loading} // Disable the trigger button while loading
                >
                    Delete
                </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the <strong>{categoryName}</strong> category.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDelete}
                        disabled={loading} // Disable the confirm button while loading
                    >
                        {loading && (
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        )}
                        {loading ? 'Deleting...' : 'Confirm'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}