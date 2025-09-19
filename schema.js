export const typeDefs = /* GraphQL */ `
  
    type user {
        id: ID!
        name: String!
    },
    type post{
        id: ID!
        content: String!,
        userId: ID!
    },
    type comment{
        id: ID!
        content: String
        userId: ID!
        postId: ID!
    },

    type Query{
        users: [user!]
        posts: [post!]
        comments: [comment!]
        user(id: ID!): user
        post(id: ID!): post
        comment(id: ID!): comment
    }
  
`;