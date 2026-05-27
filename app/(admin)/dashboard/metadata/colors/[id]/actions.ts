'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export async function updateColorAction(formData: FormData) {
    const colorId = formData.get('color_id');
    const newColorName = formData.get('color_name');
    const newHexCode = formData.get('hex_code');

    if (!colorId || !newColorName || !newHexCode) {
        redirect(`/dashboard/metadata/colors?status=error&message=Missing form data`);
    }

    // Use the server-side client for the database update
    const supabase = await createClient();
    const { error } = await supabase
        .from('colors')
        .update({
            color_name: newColorName,
            hex_code: newHexCode
        })
        .eq('color_id', colorId);

    if (error) {
        console.error('Error updating color:', error);
        redirect(`/dashboard/metadata/colors?status=error&message=${error.message}`);
    }

    revalidatePath('/dashboard/metadata/colors');
    redirect('/dashboard/metadata/colors?status=update&type=colors');
}