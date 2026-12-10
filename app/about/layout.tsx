import type { Metadata } from "next";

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
  return <>{children}</>;
}
