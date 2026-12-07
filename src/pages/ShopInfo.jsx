import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";

const pages = {
  shipping: {
    title: "Shipping",
    text: "Information about delivery locations, shipping costs and estimated delivery times will be added here.",
  },
  returns: {
    title: "Returns",
    text: "Information about returning an order, eligibility and refunds will be added here.",
  },
  privacy: {
    title: "Privacy policy",
    text: "Information about how customer details are collected, used and stored will be added here.",
  },
  terms: {
    title: "Terms & conditions",
    text: "The terms for using this shop and placing an order will be added here.",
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
        <p className="shop-info-note">Placeholder page</p>
        <p>{content.text}</p>
        <Link to="/products">Back to records</Link>
      </article>
    </main>
  );
}
