import { ingramReferral, hasAmazonRelated } from "@/lib/publishing-channels";
import { purchaseReferralUrl } from "@/lib/purchase-referrals";
import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getStoreProduct, getStoreProducts } from "@/lib/store-products";
import { storeAsset } from "@/lib/store-asset";
import { preferDirectCommerce } from "@/lib/direct-commerce";

export function generateStaticParams() {
  return getStoreProducts().map((book) => ({ slug: book.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const book = getStoreProduct(params.slug);
  if (!book) return {};
  const title = book.subtitle ? `${book.name}: ${book.subtitle}` : book.name;
  const description = book.description.split(/\n\n+/)[0].slice(0, 220);
  return {
    title,
    description,
    alternates: { canonical: `https://consonanceintelligence.com/store/books/${book.slug}` },
    openGraph: {
      title,
      description,
      type: "book",
      images: book.coverImage && !book.coverImage.startsWith("data:") ? [storeAsset(book.coverImage)] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: book.coverImage && !book.coverImage.startsWith("data:") ? [storeAsset(book.coverImage)] : undefined,
    },
  };
}

export default function BookPage({ params }: { params: { slug: string } }) {
  const book = getStoreProduct(params.slug);
  if (!book) notFound();

  const bookSchema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.name,
    alternateName: book.subtitle || undefined,
    description: book.description.split(/\\n\\n+/)[0],
    url: `https://consonanceintelligence.com/store/books/${book.slug}`,
    author: {
      "@type": "Person",
      "@id": "https://consonanceintelligence.com/#eric-j-finkley",
      name: "Eric J. Finkley",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://consonanceintelligence.com/store#publishing",
      name: "Consonance Publishing",
    },
    numberOfPages: book.pageCount || undefined,
    isbn: book.isbn || undefined,
    image: book.coverImage && !book.coverImage.startsWith("data:") ? storeAsset(book.coverImage) : undefined,
  };

  return (
    <main className="product-page">
      <Link href="/" className="back-link">← Back to store</Link>

      <section className="product-detail-grid">
        <div className="product-cover-stage">
          {book.coverImage ? (
            <img
              className="product-cover-art"
              src={storeAsset(book.coverImage)}
              alt={"Cover of " + book.name}
            />
          ) : book.buyButtonId ? (
            <div className="lulu-native-button product-native showcase">
              {React.createElement("lulu-buy-button", {
                "buy-button-id": book.buyButtonId,
                variant: "product-showcase",
              })}
            </div>
          ) : null}
        </div>

        <div className="product-direct">
          <span className="product-kicker">{book.format}</span>
          <h1>{book.name}</h1>
          {book.subtitle ? <p className="product-subtitle">{book.subtitle}</p> : null}
          <div className="product-description">
            {book.description.split(/\n\n+/).map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="product-meta-row">
            <span>Eric J. Finkley</span>
            <strong>{book.priceLabel}</strong>
          </div>

          {preferDirectCommerce(book.slug) ? (
            <div className="book-actions">
              <a
                className="product-buy"
                href={purchaseReferralUrl(book.slug, "book", true)}
              >
                Buy direct from Consonance →
              </a>
              {book.checkoutUrl && <a
                className="book-details"
                href={purchaseReferralUrl(book.slug, "book")}
                target="_blank"
                rel="noreferrer"
              >
                {"Or buy through Lulu"} ↗
              </a>}
            </div>
          ) : book.checkoutUrl ? (
            <a
              className="product-buy"
              href={purchaseReferralUrl(book.slug, "book")}
              target="_blank"
              rel="noreferrer"
            >
              Buy through Lulu ↗
            </a>
          ) : book.slug === "till-we-meet" ? (
            <div><p>Ordering is temporarily paused while we verify the correct print edition. No payment is required to inquire.</p><a className="product-buy" href="mailto:EJFinkley@ConsonanceIntelligence.com?subject=Till%20We%20Meet%20availability">Ask about availability</a></div>
          ) : null}
          {hasAmazonRelated(book.slug) && <a className="book-details" href="/store/distribution">Related Amazon editions (may differ) ?</a>}
                  {ingramReferral(book.slug, "book") && <a className="book-details" href={ingramReferral(book.slug, "book")!} target="_blank" rel="noreferrer">IngramSpark hardback (retailer pricing) &rarr;</a>}
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }}
      />
    </main>
  );
}
