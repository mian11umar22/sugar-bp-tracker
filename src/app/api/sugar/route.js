import dbConnect from '@/lib/dbConnect';
import SugarReading from '@/models/SugarReading';
import jwt from 'jsonwebtoken';
import { NextResponse } from 'next/server';

const getUser = (req) => {
    const authHeader = req.headers.get('authorization');
    if (!authHeader) return null;
    const token = authHeader.split(' ')[1];
    return jwt.verify(token, process.env.JWT_SECRET);
};

export async function GET(req) {
    try {
        await dbConnect();
        const user = getUser(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { searchParams } = new URL(req.url);
        const month = searchParams.get('month');
        const year = searchParams.get('year');

        let query = { userId: user.id };
        if (month && year) {
            const startDate = new Date(year, month - 1, 1);
            const endDate = new Date(year, month, 0, 23, 59, 59);
            query.date = { $gte: startDate, $lte: endDate };
        }

        const readings = await SugarReading.find(query).sort({ date: -1, createdAt: -1 });
        return NextResponse.json({ readings });
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        await dbConnect();
        const user = getUser(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const data = await req.json();
        const reading = await SugarReading.create({ ...data, userId: user.id });
        return NextResponse.json({ reading }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
