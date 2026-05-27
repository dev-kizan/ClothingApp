// app/(admin)/dashboard/metadata/fits/[id]/page.tsx

import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { EditFitForm } from './EditFitForm'; // Import the new client component


export default async function AdminEditFitPage({ params }: { params: { id: string } }) {
    const supabase = await createClient();

    const { data: fit, error } = await supabase
        .from('fits')
        .select('fit_id, fit_name')
        .eq('fit_id', params.id)
        .single();

    if (error || !fit) {
        notFound();
    }

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Edit Fit</h1>
            <div className="bg-white p-6 rounded-lg shadow-md">
                {/* Render the Client Component and pass the fetched data */}
                <EditFitForm fit={fit} />
            </div>
        </div>
    );
}