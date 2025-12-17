import Image from "next/image";

const customerStory = [
  {
    content: `criar minha loja com o site.ste foi a melhor decisão para o meu
          negócio. A plataforma é super intuitiva, e consegui colocar meus
          produtos à venda em poucos minutos.`,
    author: {
      name: "Annette Bonnes",
      role: "CEO Ane Corp",
      avatar: "/iconAnna.svg",
    },
  },
  {
    content: `Transformar minha ideia em uma loja online foi fácil e rápido.
          Adorei as opções de personalização e a simplicidade para gerenciar os pedidos.
           Já vejo meus produtos alcançando mais pessoas!`,
    author: {
      name: "Jacob Jones",
      role: "CEO na JJ Org",
      avatar: "/iconjacob.svg",
    },
  },
];

export function CustomerStory() {
  return (
    <section className="container py-8 md:py-10">
      <div className="flex flex-col items-center gap-12">
        <h2 className="font-sans text-gray-100 text-heading-xl py-8">
          Quem utiliza,aprova!
        </h2>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {customerStory.map((customerStory) => (
          <div
            key={customerStory.author.name}
            className=" flex flex-col gap-6 rounded-lg bg-gray-500 p-6 md:p-12"
          >
            <p className="text-balance text-gray-200">
              {customerStory.content}
            </p>
            <div className=" flex items-center gap-3">
              <div className="rounded-full relative h-10 w-10 overflow-hidden">
                <Image
                  src={customerStory.author.avatar}
                  alt="Icon com a foto do cliente"
                  fill
                  className="object-cover"
                />
              </div>

              <div className=" flex flex-col">
                <strong className="text-gray-200 text-sm">
                  {customerStory.author.name}
                </strong>
                <span className="text-xs text-gray-300">
                  {customerStory.author.role}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
