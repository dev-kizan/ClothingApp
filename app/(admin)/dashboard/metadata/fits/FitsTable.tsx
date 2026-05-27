// app/(admin)/dashboard/metadata/fits/FitsTable.tsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { deleteFit } from './actions';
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
} from "@/components/ui/alert-dialog";

type Fit = {
    fit_id: number;
    fit_name: string;
}

export default function FitsTable({ fitsList }: { fitsList: Fit[] }) {
    const [openDialogId, setOpenDialogId] = useState<number | null>(null);

    const handleDelete = async () => {
        if (openDialogId !== null) {
            // Create a new FormData object
            const formData = new FormData();
            // Append the fit_id to the FormData object
            formData.append('fit_id', openDialogId.toString());

            // Call the Server Action with the FormData object
            await deleteFit(formData);

            // Close the dialog after the deletion
            setOpenDialogId(null);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <table className="min-w-full table-auto">
                <thead>
                    <tr className="bg-gray-200 text-black uppercase text-sm leading-normal">
                        <th className="py-3 px-6 text-left">Fit Name</th>
                        <th className="py-3 px-6 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-black text-sm font-light">
                    {fitsList.map((fit) => (
                        <tr key={fit.fit_id} className="border-b border-gray-200 hover:bg-gray-100">
                            <td className="py-3 px-6 text-left whitespace-nowrap">{fit.fit_name}</td>
                            <td className="py-3 px-6 text-center">
                                <Link href={`/dashboard/metadata/fits/${fit.fit_id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                    Edit
                                </Link>
                                <AlertDialog open={openDialogId === fit.fit_id} onOpenChange={(isOpen) => isOpen ? setOpenDialogId(fit.fit_id) : setOpenDialogId(null)}>
                                    <AlertDialogTrigger asChild>
                                        <button className="text-red-600 hover:text-red-900">
                                            Delete
                                        </button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete the <strong>{fit.fit_name}</strong> fit.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                                            <AlertDialogAction onClick={handleDelete}>Continue</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}