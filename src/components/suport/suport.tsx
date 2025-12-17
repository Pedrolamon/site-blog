import { HeartHandshake, PaintbrushVertical, Store } from "lucide-react";

export function Suport() {
  return (
    <section className=" pb-8 md:py-10 ">
      <div className="container flex flex-col items-center gap-12  bg-gray-700">
        <h2 className="font-sans text-balance text-center text-heading-xl text-gray-100">
          sua loja de afiliados, simplesm do jeito que deveria ser
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {/*primeiro card */}
          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-blue-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-300 mb-4">
              <PaintbrushVertical className="h-6 w-6 text-white " />
            </div>
            <strong className="text-heading-sm text-gray-100">
              personalize o seu site
            </strong>
            <p className="text-body-sm text-gray-200">
              Adicione sua logo, favicon, cores no seu catalogo e tudo com a sua
              cara
            </p>
          </div>

          {/*Segundo card */}
          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-cyan-300">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-200 mb-4">
              <Store className="h-6 w-6 text-white " />
            </div>
            <strong className="text-heading-sm text-gray-100">
              Venda de qualquer loja
            </strong>
            <p className="text-body-sm text-gray-200">
              Não importa a loja, o Site Set permite que você insira qualquer
              link de afiliado
            </p>
          </div>

          {/*Terceiro card */}
          <div className="flex flex-col text-left gap-2 rounded-lg p-6 md:p-12 bg-blue-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-300 mb-4">
              <HeartHandshake className="h-6 w-6 text-white " />
            </div>
            <strong className="text-heading-sm text-gray-100">
              Receba suport amigável
            </strong>
            <p className="text-body-sm text-gray-200">
              Nossa equipe estará sempre pronta para te atender para ajudar no
              que for preciso
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
