import { constructMetadata } from "@/lib/metadata";
import PrivacyContent from "./PrivacyContent";

export const metadata = constructMetadata({
    title: "প্রাইভেসি পলিসি",
    description:
        "থাপড়াথাপড়ি-র গোপনীয়তা নীতি। আপনার তথ্য আমাদের কাছে কতটা নিরাপদ এবং আমরা কীভাবে তা ব্যবহার করি তা জানুন।",
});

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-slate-50/50 my-7">
            <PrivacyContent />
        </main>
    );
}
