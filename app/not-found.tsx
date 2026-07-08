import { ButtonLink } from "@/components/ButtonLink";

export default function NotFound() {
  return (
    <section className="section-pad">
      <div className="container-page text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">404</p>
        <h1 className="mt-4 text-4xl font-black text-navy md:text-6xl">Page not found</h1>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-600">The page you are looking for is not available. Return to the homepage or explore DIGIBIBEK services.</p>
        <div className="mt-8">
          <ButtonLink href="/">Back Home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
