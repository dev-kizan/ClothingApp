// app/components/ToastHandler.tsx

// 'use client';

// import { useEffect } from 'react';
// import { useSearchParams, useRouter } from 'next/navigation';
// import { toast } from 'sonner';

// export function ToastHandler() {
//     const router = useRouter();
//     const searchParams = useSearchParams();

//     useEffect(() => {
//         const status = searchParams.get('status');

//         if (status) {
//             switch (status) {
//                 case 'success':
//                     toast.success('Category created successfully!');
//                     break;
//                 case 'error':
//                     toast.error('Failed to create category. Please try again.');
//                     break;
//                 case 'validationError':
//                     toast.error('Category name must be at least 3 characters long.');
//                     break;
//                 case 'conflictError':
//                     toast.error('A category with this name already exists.');
//                     break;
//                 case 'genericError':
//                     toast.error('An unexpected error occurred. Please try again later.');
//                     break;
//             }

//             // After displaying the toast, remove the query parameter
//             const newSearchParams = new URLSearchParams(searchParams.toString());
//             newSearchParams.delete('status');

//             router.replace(`?${newSearchParams.toString()}`, { scroll: false });
//         }

//     }, [searchParams]);

//     return null;
// }



// i have this toast its only centerlized for category but i want to add color, size, cart, profile so on how do make this file most robust/ should i create individual files for each?





'use client';

import { useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';

// Define the shape of the messages object for better type safety
type ToastStatus = 'success' | 'update' | 'delete' | 'error' | 'validationError' | 'conflictError';
type ToastType = 'categories' | 'cart' | 'profile' | 'colors' | 'fits' | 'sizes' | 'bulk_categories' | 'bulk_colors';

// Define a map of messages for different toast types
const toastMessages: Record<ToastType, Partial<Record<ToastStatus, string>>> = {
    categories: {
        success: 'Category created successfully!',
        update: 'Category Updated in DB Successfully!',
        delete: 'Category Deleted from DB Successfully!',
        error: 'Failed to create category. Please try again.',
        validationError: 'Category name must be at least 3 characters long.',
        conflictError: 'A category with this name already exists.',
    },
    bulk_categories: {
        success: 'Categories created successfully!',
    },
    bulk_colors: {
        success: 'Colors created successfully!',
    },
    cart: {
        success: 'Item added to cart successfully!',
        error: 'Failed to add item to cart. Please try again.',
    },
    colors: {
        success: 'Color added to DB Successfully!',
        update: 'Color Updated in DB Successfully!',
        delete: 'Color Deleted from DB Successfully!',
        error: 'Failed to add Color to DB. Please try again.',
    },
    fits: {
        success: 'Fit added to DB successfully!',
        update: 'Fit Updated in DB Successfully!',
        delete: 'Fit Deleted from DB Successfully!',
        error: 'Failed to add Fit size to DB. Please try again.',
    },
    sizes: {
        success: 'Size added to DB successfully!',
        update: 'Size Updated in DB Successfully!',
        delete: 'Size Deleted from DB Successfully!',
        error: 'Failed to add size to DB. Please try again.',
    },
    profile: {
        success: 'Profile updated successfully!',
        error: 'Failed to update profile. Please try again.',
    },
    // Add more types here as needed
};

export function ToastHandler() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const status = searchParams.get('status');
        const type = searchParams.get('type'); // Get the type parameter
        const customMessage = searchParams.get('message'); // Get a custom message if provided

        if (status) {
            // Determine the toast message based on type and status, with a fallback
            let message = customMessage || 'An unexpected error occurred. Please try again.';

            // Type cast `type` and `status` to their respective types for safe indexing
            if (type && status && toastMessages[type as ToastType]?.[status as ToastStatus]) {
                message = toastMessages[type as ToastType][status as ToastStatus]!;
            }

            switch (status) {
                case 'success':
                case 'update':
                case 'delete':
                    toast.success(message);
                    break;
                case 'error':
                case 'validationError':
                case 'conflictError':
                case 'genericError':
                    toast.error(message);
                    break;
            }

            // After displaying the toast, remove the query parameters
            const newSearchParams = new URLSearchParams(searchParams.toString());
            newSearchParams.delete('status');
            newSearchParams.delete('type');
            newSearchParams.delete('message');

            router.replace(`?${newSearchParams.toString()}`, { scroll: false });
        }
    }, [searchParams, router]);

    return null;
}



// For a successful category creation:
// router.push('/admin/categories?status=success&type=category');

// For a failed category creation due to a validation error:
// router.push('/admin/categories?status=validationError&type=category');

// For a successful cart operation:
// router.push('/cart?status=success&type=cart');

// For a custom, one-off message: You can use the message parameter, which will override the default message for the
// given status and type:
// router.push('/settings?status=success&type=profile&message=Your profile was saved!');


