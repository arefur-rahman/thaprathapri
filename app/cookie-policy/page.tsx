import { constructMetadata } from "@/lib/metadata";
import CookieContent from "./CookieContent";

export const metadata = constructMetadata({
    title: "কুকি পলিসি",
    description:
        "থাপড়াথাপড়ি-র কুকি পলিসি। আমরা কীভাবে কুকি ব্যবহার করি এবং আপনি কীভাবে তা নিয়ন্ত্রণ করতে পারেন তা জানুন।",
});

export default function CookiePolicyPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 my-7">
            <CookieContent />
        </main>
    );
}
