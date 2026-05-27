// app/(admin)/dashboard/metadata/sizes/create/page.tsx

import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { SizesTable } from './SizesTable';

type Size = {
    size_id: number;
    size_name: string;
}

export default async function AdminSizesPage() {
    const supabase = await createClient();

    const { data: sizes, error } = await supabase
        .from('sizes')
        .select('size_id, size_name');

    if (error) {
        console.error('Error fetching sizes:', error.message);
        return <div>Failed to load sizes.</div>;
    }

    const sizesList: Size[] = sizes || [];

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Manage Sizes</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl text-black">Sizes List</h2>
                <Link href="/dashboard/metadata/sizes/create/" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                    Add New Size
                </Link>
            </div>

            <SizesTable sizesList={sizesList} />
        </div>
    );
}