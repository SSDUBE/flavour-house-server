import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs, resolvers } from './graphql/schema';
import config from './config';

(async () => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: config.apollo.introspection,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: config.server.port },
  });

  console.log(`🚀 Server ready at: ${url}`);
  console.log(`🔍 Apollo Sandbox available at: ${url}`);
  console.log(`📊 GraphQL endpoint: ${url}`);
})()
