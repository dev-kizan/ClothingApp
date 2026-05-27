// app/(admin)/dashboard/metadata/colors/[id]/page.tsx

import { notFound } from 'next/navigation';
// Import the server-side client function
import { createClient } from '@/lib/supabase/server';
import ClientEditColorForm from './client-form';

export default async function AdminEditColorPage({ params }: { params: { id: string } }) {

    // Use the server-side client to fetch data
    const supabase = await createClient();

    const { data: color, error } = await supabase
        .from('colors')
        .select('color_id, color_name, hex_code')
        .eq('color_id', params.id)
        .single();

    if (error || !color) {
        notFound();
    }

    return (
        <div>
            <h1 className="text-3xl text-black font-bold mb-6">Edit colors</h1>
            <ClientEditColorForm color={color} />
        </div>
    );
}