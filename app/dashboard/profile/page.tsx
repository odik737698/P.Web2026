// File: src/app/dashboard/profile/page.tsx

export const instant = false;

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logoutAction } from "@/action/auth";
import Link from "next/link";

export default async function ProfilePage() {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("praktikum_session");

    if (!sessionCookie) redirect("/login");

    const userData = JSON.parse(sessionCookie.value);

    return (
        <main className="min-h-screen bg-slate-50 p-6">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
                    <div>
                        <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full mb-2">
                            HALAMAN PROFIL (TERPROTEKSI)
                        </span>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Profil Pengguna
                        </h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/dashboard"
                            className="text-sm text-blue-600 font-semibold hover:underline"
                        >
                            &larr; Dashboard
                        </Link>

                        <form action={logoutAction}>
                            <button
                                type="submit"
                                className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
                            >
                                Keluar (Logout)
                            </button>
                        </form>
                    </div>
                </div>

                <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 space-y-2 text-sm text-slate-700">
                    <h2 className="font-bold text-base text-slate-800 mb-3">
                        Data Profil:
                    </h2>

                    <p>
                        <strong>Nama Lengkap:</strong> {userData.name}
                    </p>

                    <p>
                        <strong>NIM:</strong> {userData.nim ?? "-"}
                    </p>

                    <p>
                        <strong>Email:</strong> {userData.email}
                    </p>

                    <p>
                        <strong>Hak Akses:</strong> {userData.role}
                    </p>
                </div>
            </div>
        </main>
    );
}