import React from "react";
import { BRAND } from "@/lib/constants";
import { Product } from "@/types";

interface SchemaJsonLdProps {
  product?: Product;
}

export function SchemaJsonLd({ product }: SchemaJsonLdProps) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    name: BRAND.name,
    legalName: BRAND.legalName,
    url: "https://signaturebybharathi.com",
    logo: "https://signaturebybharathi.com/logo.png",
    description: BRAND.description,
    founder: [
      {
        "@type": "Person",
        name: "Sangeetha Bharathi",
      },
      {
        "@type": "Person",
        name: "Divya Bharathi",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.location.street,
      addressLocality: BRAND.location.city,
      addressRegion: BRAND.location.state,
      postalCode: BRAND.location.pincode,
      addressCountry: "IN",
    },
    telephone: BRAND.phoneDisplay,
    sameAs: [
      BRAND.instagram,
      "https://www.facebook.com/signaturebybharathi",
    ],
    priceRange: "₹₹₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:30",
        closes: "19:30",
      },
    ],
  };

  const productSchema = product
    ? {
        "@context": "https://schema.org/",
        "@type": "Product",
        name: product.name,
        image: product.images.map((img) => img.url),
        description: product.description,
        sku: product.sku,
        brand: {
          "@type": "Brand",
          name: BRAND.name,
        },
        offers: {
          "@type": "Offer",
          url: `https://signaturebybharathi.com/product/${product.id}`,
          priceCurrency: "INR",
          price: product.priceINR,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: "0",
              currency: "INR",
            },
            shippingDestination: [
              {
                "@type": "DefinedRegion",
                addressCountry: ["IN", "US", "GB", "CA", "SG", "AE", "AU"],
              },
            ],
          },
        },
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
    </>
  );
}
