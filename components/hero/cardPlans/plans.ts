// Fonte única dos planos: alterar nome ou preço aqui atualiza o site todo
export interface Plan {
  id: string;
  title: string;
  speed: string;
  price: string;
  highlight?: boolean;
}

export const PLANS: Plan[] = [
  { id: "300", title: "Plano Essencial", speed: "300 Mega", price: "79,90" },
  {
    id: "600",
    title: "Plano Avançado",
    speed: "600 Mega",
    price: "99,90",
    highlight: true,
  },
  { id: "1000", title: "Plano Ultra", speed: "1000 Mega", price: "129,90" },
  {
    id: "1000+tv",
    title: "Plano Completo",
    speed: "1000 Mega + TV",
    price: "169,90",
  },
];

export const BEST_PLAN_ID = "1000+tv";
