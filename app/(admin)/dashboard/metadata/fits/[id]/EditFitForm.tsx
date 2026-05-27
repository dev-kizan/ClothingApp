// app/(admin)/dashboard/metadata/fits/[id]/EditFitForm.tsx

'use client';

import { updateFit } from './actions';
import { useFormStatus } from 'react-dom';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

function SubmitButton({ isChanged }: { isChanged: boolean }) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            aria-disabled={pending || !isChanged}
            className={`py-2 px-4 rounded flex items-center justify-center ${isChanged ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-400 hover:bg-gray-500'} text-white disabled:cursor-not-allowed`}
            disabled={pending || !isChanged}
        >
            {pending ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Updating...
                </>
            ) : 'Update Fit'}
        </button>
    );
}

export function EditFitForm({ fit }: { fit: { fit_id: number, fit_name: string } }) {
    const [currentFitName, setCurrentFitName] = useState(fit.fit_name);
    const router = useRouter();

    // Check if the current name is different from the original name
    const isChanged = currentFitName !== fit.fit_name;

    const handleCancel = () => {
        router.push('/dashboard/metadata/fits');
    };

    return (
        <form action={updateFit} className="space-y-4">
            <input type="hidden" name="fit_id" defaultValue={fit.fit_id} />
            <div>
                <label htmlFor="fit_name" className="block text-sm font-medium text-gray-700">Fit Name</label>
                <input
                    type="text"
                    id="fit_name"
                    name="fit_name"
                    value={currentFitName}
                    onChange={(e) => setCurrentFitName(e.target.value)}
                    className="mt-1 block w-full rounded-md text-black border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2"
                />
            </div>
            <div className="flex justify-end space-x-2">
                {!isChanged && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="py-2 px-4 rounded bg-gray-400 hover:bg-gray-500 text-white"
                    >
                        Cancel
                    </button>
                )}
                <SubmitButton isChanged={isChanged} />
            </div>
        </form>
    );
}