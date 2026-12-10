import type { Metadata } from "next";

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",

  "mainEntity": {
    "@type": "Person",
    "@id": "https://pmlabiisert.github.io/ESMSCCG/about#person",

    "name": "Dr. Padmabati Mondal",

    "jobTitle": "Assistant Professor",

    "description":
      "Dr. Padmabati Mondal is an Assistant Professor in the Department of Chemistry at the Indian Institute of Science Education and Research (IISER) Tirupati and Principal Investigator of the Excited State & Multi Scale Computational Chemistry Group (ESMSCCG). Her research focuses on excited-state quantum chemistry, photochemistry, spectroscopy, molecular modelling and multiscale computational simulations.",

    "image":
      "https://pmlabiisert.github.io/ESMSCCG/photos/about_pi_pic/blurry.jpg",

    "url": "https://pmlabiisert.github.io/ESMSCCG/about",

    "affiliation": {
      "@type": "Organization",
      "name":
        "Indian Institute of Science Education and Research (IISER) Tirupati",
      "url": "https://www.iisertirupati.ac.in/"
    },

    "sameAs": [
      "https://scholar.google.com/citations?user=u61Vm5MAAAAJ&hl=en",
      "https://orcid.org/0000-0003-1523-630X",
      "https://www.researchgate.net/profile/Padmabati-Mondal",
      "https://academictree.org/chemistry/tree.php?pid=831191"
    ]
  }
};

export const metadata: Metadata = {
  title: "Dr. Padmabati Mondal | Assistant Professor, IISER Tirupati",

  description:
    "Official academic profile of Dr. Padmabati Mondal, Assistant Professor in the Department of Chemistry at the Indian Institute of Science Education and Research (IISER) Tirupati and Principal Investigator of the Excited State & Multi Scale Computational Chemistry Group (ESMSCCG). Her research includes excited-state quantum chemistry, photochemistry, spectroscopy, molecular modelling and multiscale computational simulations.",

  alternates: {
    canonical: "https://pmlabiisert.github.io/ESMSCCG/about",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageJsonLd),
        }}
      />

      {children}
    </>
  );
}
