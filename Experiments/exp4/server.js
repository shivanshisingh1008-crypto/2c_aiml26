
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

// Create GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: String
    }
`);

// Define resolver functions
const root = {
    hello: () => {
        return "Hello GraphQL!";
    },

    student: () => {
        return "My name is Shivanshi Singh";
    }
};

// GraphQL API route
app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/graphql");
});
