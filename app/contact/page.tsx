import { constructMetadata } from "@/lib/metadata";
import ContactContent from "./ContactContent";

export const metadata = constructMetadata({
    title: "যোগাযোগ",
    description: "আমাদের সাথে যোগাযোগ করুন। আপনার যেকোনো প্রয়োজনে আমরা আপনার পাশে আছি।",
});

export default function ContactPage() {
    return <ContactContent />;
}
