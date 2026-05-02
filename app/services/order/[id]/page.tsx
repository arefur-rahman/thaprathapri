import { constructMetadata } from "@/lib/metadata";
import { getServiceById } from "@/lib/services";
import { notFound } from "next/navigation";
import OrderContent from "./OrderContent";

interface PageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps) {
    const { id } = await params;
    const service = getServiceById(id);

    if (!service) return constructMetadata({ title: "সার্ভিস পাওয়া যায়নি" });

    return constructMetadata({
        title: `${service.title} অর্ডার করুন`,
        description: service.description,
    });
}

export default async function OrderPage({ params }: PageProps) {
    const { id } = await params;
    const service = getServiceById(id);

    if (!service) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-slate-50/50 my-10">
            <OrderContent service={service} />
        </main>
    );
}
