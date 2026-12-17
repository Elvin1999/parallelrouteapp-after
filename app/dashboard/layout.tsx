import Link from "next/link";
import type { ReactNode } from "react";

interface DashboardLayoutProps {
    children: ReactNode;
    users: ReactNode;
    analytics: ReactNode;
}

export default function DashboardLayout({
    children,
    users,
    analytics,
}: DashboardLayoutProps) {
    return (
        <div className="space-y-6">

            <h1 className="text-4xl font-bold">
                Admin Dashboard
            </h1>

            <nav className="flex gap-4">

                <Link
                    href="/dashboard"
                    className="rounded-lg bg-blue-600 px-5 py-3 text-white"
                >
                    Overview
                </Link>

                <Link
                    href="/dashboard/insights"
                    className="rounded-lg bg-purple-600 px-5 py-3 text-white"
                >
                    Insights
                </Link>

            </nav>

            {children}

            <div className="grid gap-5 md:grid-cols-2">

                <section>
                    {users}
                </section>

                <section>
                    {analytics}
                </section>

            </div>

        </div>
    );
}