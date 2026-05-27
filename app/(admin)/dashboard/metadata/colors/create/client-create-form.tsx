// app/(admin)/dashboard/metadata/colors/create/client-create-form.tsx

// 'use client';

// import React, { useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { createColors } from './actions';
// import { Button } from '@/components/ui/button';

// export default function ClientCreateColorForm() {
//     const [loading, setLoading] = useState(false);
//     const router = useRouter();

//     const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//         event.preventDefault();
//         setLoading(true);

//         const formData = new FormData(event.currentTarget);
//         await createColors(formData);

//         // The action handles the redirect, no need to set loading to false.
//     };

//     const handleCancel = () => {
//         router.push('/dashboard/metadata/colors');
//     };

//     return (
//         <div className="bg-white p-6 rounded-lg shadow-md">
//             <form className="space-y-4" onSubmit={handleFormSubmit}>
//                 <div>
//                     <label htmlFor="name" className="block text-sm font-medium text-gray-700">Color Name</label>
//                     <input
//                         type="text"
//                         id="name"
//                         name="name"
//                         className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
//                         required
//                         disabled={loading}
//                     />
//                 </div>
//                 <div>
//                     <label htmlFor="hex" className="block text-sm font-medium text-gray-700">Hex Code</label>
//                     <input
//                         type="text"
//                         id="hex"
//                         name="hex"
//                         className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
//                         required
//                         disabled={loading}
//                     />
//                 </div>
//                 <div className="flex justify-end space-x-4">
//                     <Button
//                         type="button"
//                         variant="outline"
//                         onClick={handleCancel}
//                         disabled={loading}
//                     >
//                         Cancel
//                     </Button>
//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 flex items-center"
//                     >
//                         {loading && (
//                             <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                             </svg>
//                         )}
//                         {loading ? 'Creating...' : 'Create color'}
//                     </button>
//                 </div>
//             </form>
//         </div>
//     );
// }