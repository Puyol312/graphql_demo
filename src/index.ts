import { ApolloServer } from "apollo-server";

import { typeDefs } from "./schema";
import { resolvers } from "./resolvers";

// Creá un servidor GraphQL con estas reglas y funciones
const server = new ApolloServer({ typeDefs, resolvers });

// Arrancá el servidor y escuchá requests
server.listen().then(({ url }) => {
  console.log(`Servidor listo en ${url}`);
});