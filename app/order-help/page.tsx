import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Book order help",
  description: "Find help with a Consonance Publishing book order, shipping, or digital edition.",
  alternates: { canonical: "https://consonanceintelligence.com/store/order-help" },
};

export default function OrderHelpPage() {
  return (
    <main className="product-page">
      <Link href="/" className="back-link">&larr; Back to bookstore</Link>
      <section className="product-direct">
        <h1>Book order help</h1>
        <p className="product-subtitle">Find the retailer on your order confirmation or receipt. Each retailer handles its own checkout, delivery and refund requests.</p>
        <div className="product-description">
          <h2>Lulu print orders</h2>
          <p>For shipping, order changes or delivery questions, use the order confirmation from Lulu or its <a href="https://help.luludirect.lulu.com/en/support/solutions/articles/64000311712-embedded-checkout-information/">checkout help</a>.</p>
          <h2>IngramSpark orders</h2>
          <p>Refer to your IngramSpark receipt and <a href="https://www.ingramspark.com/ecommerce-faq">ordering FAQ</a> for print, shipping and order questions.</p>
          <h2>Amazon Kindle and print</h2>
          <p>Open your Amazon account's order history or Kindle library for delivery, access and refund assistance. Amazon editions may differ from our direct print editions.</p>
          <h2>Need help from Consonance?</h2>
          <p>If a title, format, price or purchase link appears incorrect, or you cannot identify your retailer, <a href="mailto:EJFinkley@ConsonanceIntelligence.com?subject=Consonance%20Publishing%20order%20help">email Consonance Publishing</a>. Include the title, format, retailer, order reference if available, and a brief description of the issue. Do not send payment-card information, passwords or full billing details.</p>
        </div>
      </section>
    </main>
  );
}
