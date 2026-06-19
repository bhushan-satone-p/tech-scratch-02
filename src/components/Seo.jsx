import { Helmet } from "react-helmet-async";

const Seo = ({ title, description, name, keywords }) => {
  const siteName = name || "Your Default Site Name";
  const url = "";
  const type = "website";

  return (
    <Helmet>
      {/* ----- ----- Standard metadata tags ----- ----- */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {/* <link rel="canonical" href={url} /> */}
      <meta name="keywords" content={keywords.join(", ")} />

      {/* ----- ----- Facebook / Linkedin / Open Graph tags ----- ----- */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      {/* <meta property="og:image" content={imageUrl} /> */}
      <meta property="og:site-name" content={siteName} />

      {/* ----- ----- Twitter tags ----- ----- */}
      <meta name="twitter:card" content="summer-large-image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {/* <meta name="twitter:image" content={imageUrl} /> */}
      <meta name="twitter:site" content="@your-twitter-handle" />
    </Helmet>
  );
};

export default Seo;
