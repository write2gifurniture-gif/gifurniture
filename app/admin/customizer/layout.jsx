// app/admin/customizer/layout.jsx
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import jwt from 'jsonwebtoken';
import '../../../globals.css';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production';

export default async function CustomizerLayout({ children }) {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token')?.value;

    if (!token) {
        redirect('/admin/login');
    }

    try {
        jwt.verify(token, JWT_SECRET);
    } catch (error) {
        redirect('/admin/login');
    }

    return (
        <div className="bg-[#F6FAFE] text-on-surface min-h-screen">
            {children}
        </div>
    );
}
