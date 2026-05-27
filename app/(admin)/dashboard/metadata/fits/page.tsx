// app/(admin)/dashboard/metadata/fits/page.tsx

import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import FitsTable from './FitsTable';

type Fit = {
    fit_id: number;
    fit_name: string;
}

export default async function AdminFitsPage() {
    const supabase = await createClient();

    const { data: fits, error } = await supabase
        .from('fits')
        .select('fit_id, fit_name');

    if (error) {
        console.error('Error fetching fits:', error.message);
        return <div>Failed to load fits.</div>;
    }

    const fitsList: Fit[] = fits || [];

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Manage Fits</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl text-black">Fits List</h2>
                <Link href="/dashboard/metadata/fits/create/" className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
                    Add New Fit
                </Link>
            </div>

            <FitsTable fitsList={fitsList} />
        </div>
    );
}