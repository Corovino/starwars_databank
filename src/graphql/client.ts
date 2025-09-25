// src/graphql/client.ts
import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

export const client = new ApolloClient({
  link: new HttpLink({
    uri: "https://graphql.org/graphql/", 
  }),
  cache: new InMemoryCache(),
});