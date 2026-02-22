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

export async function PUT(req, { params }) {
    try {
        await dbConnect();
        const user = getUser(req);
        const { id } = await params;
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const data = await req.json();
        const reading = await SugarReading.findOneAndUpdate(
            { _id: id, userId: user.id },
            data,
            { new: true }
        );

        if (!reading) return NextResponse.json({ error: 'Not found' }, { status: 404 });
        return NextResponse.json({ reading });
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        await dbConnect();
        const user = getUser(req);
        const { id } = await params;
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const reading = await SugarReading.findOneAndDelete({ _id: id, userId: user.id });
        if (!reading) return NextResponse.json({ error: 'Not found' }, { status: 404 });
        return NextResponse.json({ message: 'Deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}
