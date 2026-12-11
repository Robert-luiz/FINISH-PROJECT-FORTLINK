// O valor de cada modo também é usado na URL (ex.: /#planos)
export enum AppMode {
  HOME = "inicio",
  PLANS = "planos",
  BEST_PLAN = "melhor-plano",
  ABOUT = "sobre",
}

export interface MenuItem {
  id: AppMode;
  label: string;
  icon: string;
}
