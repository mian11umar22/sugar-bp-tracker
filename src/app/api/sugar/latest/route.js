import dbConnect from '@/lib/dbConnect';
import SugarReading from '@/models/SugarReading';
import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        await dbConnect();
        const authHeader = req.headers.get('authorization');
        if (!authHeader) return NextResponse.json({ error: 'Auth required' }, { status: 401 });

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const latest = await SugarReading.findOne({ userId: decoded.id }).sort({ date: -1, createdAt: -1 });
        return NextResponse.json({ latest });
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
