// app/(admin)/dashboard/metadata/colors/colors-table.tsx

'use client';

import { useState } from 'react';
import Link from 'next/link';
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
import { deleteColorAction } from './actions';

type Colors = {
    color_id: number;
    color_name: string;
    hex_code: string;
};

export default function ColorsTable({ colors }: { colors: Colors[] }) {
    const [openDialogId, setOpenDialogId] = useState<number | null>(null);

    const handleDelete = async () => {
        if (openDialogId !== null) {
            await deleteColorAction(openDialogId);
            setOpenDialogId(null);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <table className="min-w-full table-auto">
                <thead>
                    <tr className="bg-gray-200 text-black uppercase text-sm leading-normal">
                        <th className="py-3 px-6 text-left">Color Name</th>
                        <th className="py-3 px-6 text-left">Hex Code</th>
                        <th className="py-3 px-6 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="text-black text-sm font-light">
                    {colors.map((color) => (
                        <tr key={color.color_id} className="border-b border-gray-200 hover:bg-gray-100">
                            <td className="py-3 px-6 text-left whitespace-nowrap">{color.color_name}</td>
                            <td className="py-3 px-6 text-left">{color.hex_code}</td>
                            <td className="py-3 px-6 text-center">
                                <Link href={`/dashboard/metadata/colors/${color.color_id}`} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                    Edit
                                </Link>
                                <AlertDialog open={openDialogId === color.color_id} onOpenChange={(isOpen) => isOpen ? setOpenDialogId(color.color_id) : setOpenDialogId(null)}>
                                    <AlertDialogTrigger asChild>
                                        <button className="text-red-600 hover:text-red-900">
                                            Delete
                                        </button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete the <strong>{color.color_name}</strong> color.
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