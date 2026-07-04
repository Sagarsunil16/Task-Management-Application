import { createContainer, InjectionMode } from "awilix";

const container = createContainer({
  injectionMode: InjectionMode.CLASSIC,
});

export const setupRegistry = () => {
  // TODO: Register repositories, use cases, and services here
  // e.g., container.register({ ... })
};

export default container;
