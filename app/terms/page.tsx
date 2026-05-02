import { constructMetadata } from "@/lib/metadata";
import TermsContent from "./TermsContent";

export const metadata = constructMetadata({
    title: "টার্মস অ্যান্ড কন্ডিশনস",
    description: "থাপড়াথাপড়ি-র ব্যবহারের শর্তাবলী এবং নীতিমালা। আমাদের পরিষেবা গ্রহণ করার আগে বিস্তারিত জেনে নিন।",
});

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 my-7">
            <TermsContent />
        </main>
    );
}
