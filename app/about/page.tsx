import { constructMetadata } from "@/lib/metadata";
import AboutContent from "./AboutContent";

export const metadata = constructMetadata({
    title: "আমাদের সম্পর্কে",
    description: "থাপড়াথাপড়ি সম্পর্কে আরও জানুন। আমরা কারা এবং আমরা কীভাবে কাজ করি।",
});

export default function AboutPage() {
    return <AboutContent />;
}
