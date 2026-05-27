// app/(admin)/dashboard/metadata/colors/[id]/page.tsx

import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { EditSizeForm } from './EditSizeForm';

export default async function AdminEditSizePage({ params }: { params: { id: string } }) {
    const supabase = await createClient();

    const { data: size, error } = await supabase
        .from('sizes')
        .select('size_id, size_name')
        .eq('size_id', params.id)
        .single();

    if (error || !size) {
        notFound();
    }

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Edit Size</h1>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <EditSizeForm size={size} />
            </div>
        </div>
    );
}