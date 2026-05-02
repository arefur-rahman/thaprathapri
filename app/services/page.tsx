import { constructMetadata } from "@/lib/metadata";
import ServicesContent from "./ServicesContent";

export const metadata = constructMetadata({
    title: "আমাদের সেবা সমূহ",
    description: "থাপড়াথাপড়ি-র বিভিন্ন প্যাকেজ এবং সেবা সমূহ সম্পর্কে জানুন।",
});

export default function ServicesPage() {
    return <ServicesContent />;
}
