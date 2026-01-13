
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseClient';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email } = body;

        if (!email) {
            return NextResponse.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        // Insert/Upsert into doctor_whitelist
        const { error } = await supabaseAdmin
            .from('doctor_whitelist')
            .upsert({
                email,
                name: name || null, // Optional
                created_at: new Date().toISOString(),
            }, { onConflict: 'email' });

        if (error) {
            console.error('Error whitelisting doctor:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Internal Error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
