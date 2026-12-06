import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales et politique de confidentialité du site ELYONTECH.",
  robots: { index: false },
};

// TODO : compléter avec les informations légales officielles (NINEA, RCCM, hébergeur…)
export default function LegalPage() {
  return (
    <section className="container-x max-w-3xl pb-24 pt-36 sm:pt-44">
      <h1 className="display text-[48px] sm:text-[72px]">
        Mentions légales
      </h1>
      <div className="mt-12 space-y-10 text-ink-soft [&_h2]:heading [&_h2]:mb-3 [&_h2]:text-[24px] [&_h2]:text-ink">
        <div>
          <h2>Éditeur du site</h2>
          <p>
            {site.name} — raison sociale, forme juridique, capital, RCCM et NINEA à renseigner.
            <br />
            Adresse : {site.contact.address}
            <br />
            E-mail : {site.contact.email} · Téléphone : {site.contact.phone}
          </p>
        </div>
        <div>
          <h2>Directeur de la publication</h2>
          <p>À renseigner.</p>
        </div>
        <div>
          <h2>Hébergement</h2>
          <p>Nom, adresse et contact de l’hébergeur à renseigner.</p>
        </div>
        <div>
          <h2>Données personnelles</h2>
          <p>
            Les informations transmises via le formulaire de devis sont utilisées uniquement pour répondre à votre
            demande. Elles ne sont ni vendues ni cédées à des tiers. Conformément à la loi sénégalaise n° 2008-12 sur la
            protection des données à caractère personnel, vous pouvez demander l’accès, la rectification ou la
            suppression de vos données en écrivant à {site.contact.email}.
          </p>
        </div>
        <div>
          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus de ce site (textes, logo, visuels) est la propriété de {site.name}. Toute
            reproduction sans autorisation est interdite.
          </p>
        </div>
      </div>
    </section>
  );
}
