
import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseClient';
import crypto from 'crypto';

// Helper to hash password (SHA-256) matching Flutter implementation
function hashPassword(password: string): string {
    return crypto.createHash('sha256').update(password).digest('hex');
}

// Helper to generate Share Code (6 chars, alphanumeric)
function generateShareCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = '';
    // Use crypto for better randomness
    const randomBytes = crypto.randomBytes(6);
    for (let i = 0; i < 6; i++) {
        result += chars[randomBytes[i] % chars.length];
    }
    return result;
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, phone, password } = body;

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: 'Name, Email, and Password are required' },
                { status: 400 }
            );
        }

        const role = 'Dokter';
        const userId = crypto.randomUUID();
        const shareCode = generateShareCode();
        const hashedPassword = hashPassword(password);

        // 1. Insert into 'users' table
        const { error: userError } = await supabaseAdmin
            .from('users')
            .insert({
                id: userId,
                name,
                email,
                phone,
                role,
                share_code: shareCode,
                created_at: new Date().toISOString(),
            });

        if (userError) {
            console.error('Error creating user:', userError);
            return NextResponse.json({ error: userError.message }, { status: 500 });
        }

        // 2. Insert into 'user_credentials' table
        const { error: credError } = await supabaseAdmin
            .from('user_credentials')
            .insert({
                email,
                password: hashedPassword,
                updated_at: new Date().toISOString(),
            });

        if (credError) {
            // Rollback user creation if credentials fail? 
            // For V1, we just report error. In prod, use transaction or better cleanup.
            console.error('Error creating credentials:', credError);
            return NextResponse.json(
                { error: `User created but password failed: ${credError.message}` },
                { status: 500 }
            );
        }

        return NextResponse.json({ success: true, userId, shareCode });
    } catch (error: any) {
        console.error('Internal Error:', error);
        return NextResponse.json(
            { error: error.message || 'Internal Server Error' },
            { status: 500 }
        );
    }
}
