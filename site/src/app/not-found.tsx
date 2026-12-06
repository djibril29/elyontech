import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="container-x pb-32 pt-40 text-center sm:pt-52">
      <p className="eyebrow mb-6">Erreur 404</p>
      <h1 className="display text-[56px] sm:text-[96px]">
        Page introuvable
      </h1>
      <p className="mx-auto mt-6 max-w-md text-ink-soft">La page demandée n’existe pas ou a été déplacée.</p>
      <div className="mt-10 flex justify-center">
        <Button href="/" variant="ink">
          Retour à l’accueil
        </Button>
      </div>
    </section>
  );
}
