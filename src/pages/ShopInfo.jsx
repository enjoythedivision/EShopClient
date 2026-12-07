import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";

const pages = {
  shipping: {
    title: "Shipping",
    sections: [
      {
        heading: "Packing your records",
        text: "Records are packed in protective mailers to help keep sleeves and vinyl safe in transit. Please check that your delivery address is complete and correct before placing an order.",
      },
      {
        heading: "Delivery",
        text: "Delivery times depend on your location and the carrier. Shipping costs and available delivery options are shown at checkout. During busy periods, orders may take a little longer to arrive.",
      },
      {
        heading: "Problems with a delivery",
        text: "If your parcel arrives damaged or has not arrived when expected, contact the shop with your order number. Keep the packaging and take photographs of any visible damage so the issue can be checked.",
      },
    ],
  },
  returns: {
    title: "Returns",
    sections: [
      {
        heading: "Returning an order",
        text: "If you need to return a record, contact the shop before sending it back. Include your order number, the record title and the reason for the return so we can help with the next steps.",
      },
      {
        heading: "Condition and packaging",
        text: "Please keep records, sleeves and any included inserts together. Use suitable protective packaging when returning an item to prevent damage on the way back.",
      },
      {
        heading: "Damaged or incorrect items",
        text: "If you receive the wrong record or notice a fault, let the shop know and include a short description of the problem. Photographs of the item and packaging can help resolve the issue.",
      },
    ],
  },
  privacy: {
    title: "Privacy policy",
    sections: [
      {
        heading: "Information you provide",
        text: "When placing an order, you may be asked for details such as your name, email address and delivery address. These details help the shop process your order and respond to questions about it.",
      },
      {
        heading: "Using your information",
        text: "Order information is used to arrange delivery, provide customer support and keep order records. Delivery details may need to be shared with a carrier to get your parcel to the right address.",
      },
      {
        heading: "Questions about your data",
        text: "If you have questions about the personal information connected to an order, contact the shop. Avoid including passwords or sensitive payment details in your message.",
      },
    ],
  },
  terms: {
    title: "Terms & conditions",
    sections: [
      {
        heading: "Products and availability",
        text: "Product pages describe the record, its price and its availability. Artwork is provided as a guide; packaging and editions may vary, so check the product description before ordering.",
      },
      {
        heading: "Placing an order",
        text: "Review the items, quantities and delivery details before submitting your order. Keep your order confirmation so you can refer to it if you need help from the shop.",
      },
      {
        heading: "Using the shop",
        text: "Please provide accurate information when ordering and use the website responsibly. If you spot an incorrect listing, price or other detail, let the shop know so it can be checked.",
      },
    ],
  },
};

export default function ShopInfo() {
  const { page } = useParams();
  const content = Object.hasOwn(pages, page) ? pages[page] : null;

  if (!content) return <NotFound />;

  return (
    <main className="shop-info container" id="main" tabIndex={-1}>
      <article>
        <h1>{content.title}</h1>
        <p className="shop-info-note">Sample text for this demo shop.</p>
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <Link to="/products">Back to records</Link>
      </article>
    </main>
  );
}
