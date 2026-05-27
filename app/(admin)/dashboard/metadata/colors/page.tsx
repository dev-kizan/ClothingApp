// app/(admin)/dashboard/metadata/colors/page.tsx

import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import ColorsTable from './colors-table';

type Colors = {
    color_id: number;
    color_name: string;
    hex_code: string;
};

export default async function AdminColorsPage() {
    const supabase = await createClient();
    const { data: colors, error } = await supabase
        .from('colors')
        .select('color_id, color_name, hex_code');

    if (error) {
        console.error('Error fetching colors:', error.message);
        return <div>Failed to load colors.</div>;
    }

    const colorsList: Colors[] = colors || [];

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Manage Colors</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl text-black">Colors List</h2>
                <Link href="/dashboard/metadata/colors/create/" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                    Add New Color
                </Link>
            </div>
            <ColorsTable colors={colorsList} />
        </div>
    );
}