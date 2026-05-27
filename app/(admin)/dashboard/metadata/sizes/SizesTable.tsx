'use client';

import Link from 'next/link';
import { deleteSize } from './actions';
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
import { useState } from 'react';

type Size = {
    size_id: number;
    size_name: string;
}

export function SizesTable({ sizesList }: { sizesList: Size[] }) {
    const [openDialogId, setOpenDialogId] = useState<number | null>(null);

    const handleDelete = async () => {
        if (openDialogId !== null) {
            const formData = new FormData();
            formData.append('size_id', openDialogId.toString());
            await deleteSize(formData);
            setOpenDialogId(null);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <table className="min-w-full table-auto">
                <thead>
                    <tr className="bg-gray-200 text-black uppercase text-sm leading-normal">
                        <th className="py-3 px-6 text-left">Size Name</th>
                        <th className="py-3 px-6 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-black text-sm font-light">
                    {sizesList.map((size) => (
                        <tr key={size.size_id} className="border-b border-gray-200 hover:bg-gray-100">
                            <td className="py-3 px-6 text-left whitespace-nowrap">{size.size_name}</td>
                            <td className="py-3 px-6 text-center">
                                <Link href={`/dashboard/metadata/sizes/${size.size_id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                    Edit
                                </Link>
                                <AlertDialog open={openDialogId === size.size_id} onOpenChange={(isOpen) => isOpen ? setOpenDialogId(size.size_id) : setOpenDialogId(null)}>
                                    <AlertDialogTrigger asChild>
                                        <button className="text-red-600 hover:text-red-900">
                                            Delete
                                        </button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete the <strong>{size.size_name}</strong> size.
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